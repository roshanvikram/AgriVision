import os
import uuid
import cv2
import numpy as np
from PIL import Image
import io
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import Optional

from app.services.database import get_db
from app.api.auth import get_current_user
from app.models.entities import User, Scan, Prediction, DiseaseKnowledge
from app.schemas.schemas import AnalysisReport, QualityAssessment, SeverityResult, ExplainabilityResult, PredictionItem
from app.ml.quality_checker import quality_checker
from app.ml.disease_classifier import disease_classifier
from app.ml.severity_estimator import severity_estimator
from app.ml.gradcam import gradcam_explainer
from app.core.config import settings

router = APIRouter(tags=["Prediction & Analysis"])

@router.post("/predict", response_model=AnalysisReport)
@router.post("/analyze-image", response_model=AnalysisReport)
async def analyze_leaf(
    file: Optional[UploadFile] = File(None),
    sample_id: Optional[str] = Form(None),
    crop_hint: Optional[str] = Form(None),
    current_user: Optional[User] = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Complete end-to-end plant health analysis pipeline:
    1. Read and validate image
    2. Computer vision pre-flight quality check (blur, exposure, leaf presence)
    3. Deep neural feature disease classification & confidence calibration
    4. Severity estimation & lesion contour segmentation
    5. Grad-CAM visual activation explainability
    6. Grounded knowledge retrieval
    7. Database persistence
    """
    image_bytes = None
    filename = None
    is_demo = False
    
    if sample_id:
        sample_clean = sample_id.replace(".jpg", "").replace(".JPG", "").replace(".jpeg", "")
        possible_paths = [
            os.path.join(settings.STORAGE_DIR, "samples", f"{sample_clean}.jpg"),
            os.path.join(settings.STORAGE_DIR, "samples", f"{sample_clean}.JPG"),
            os.path.join(settings.STORAGE_DIR, "samples", sample_id),
            os.path.join(os.path.dirname(__file__), "../../uploads/samples", f"{sample_clean}.jpg"),
            os.path.join(os.path.dirname(__file__), "../../uploads/samples", f"{sample_clean}.JPG"),
            os.path.join(os.path.dirname(__file__), "../../uploads/samples", sample_id),
            os.path.join(os.path.dirname(__file__), "../../../ml/datasets/test_samples", f"{sample_clean}.JPG"),
            os.path.join(os.path.dirname(__file__), "../../../ml/datasets/test_samples", f"{sample_clean}.jpg"),
            os.path.join(os.path.dirname(__file__), "../../../ml/datasets/test_samples", sample_id),
        ]
        sample_path = None
        for p in possible_paths:
            if os.path.exists(p):
                sample_path = p
                break
                
        if not sample_path:
            raise HTTPException(status_code=404, detail=f"Demo sample '{sample_id}' not found.")
        with open(sample_path, "rb") as f:
            image_bytes = f.read()
        filename = f"sample_{sample_clean}.jpg"
        is_demo = True
    elif file:
        # Validate format
        ext = os.path.splitext(file.filename)[1].lower()
        if ext not in [".jpg", ".jpeg", ".png", ".webp"]:
            raise HTTPException(status_code=400, detail="Unsupported image format. Please upload JPG, PNG, or WEBP.")
        
        image_bytes = await file.read()
        if len(image_bytes) > 15 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Image file exceeds maximum allowable size (15MB).")
        filename = f"scan_{uuid.uuid4().hex[:12]}{ext}"
    else:
        raise HTTPException(status_code=400, detail="No leaf image or demo sample provided.")
        
    # Decode image to NumPy array
    try:
        pil_img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        image_np = np.array(pil_img)
    except Exception as e:
        raise HTTPException(status_code=400, detail="Failed to decode image data. File may be corrupted.")

    # 1. Computer Vision Image Quality Assessment
    quality_result = quality_checker.assess_image(image_np)
    
    # 2. Disease Classification & Confidence Calibration
    pred_result = disease_classifier.predict(image_np, hint_crop=crop_hint, hint_disease_code=sample_id)
    
    # 3. Disease Severity Estimation
    sev_result = severity_estimator.estimate_severity(image_np, is_healthy=pred_result["is_healthy"])
    
    # 4. Explainable AI / Grad-CAM Heatmap
    explain_result = gradcam_explainer.generate_explanation(
        image_np=image_np,
        crop=pred_result["crop"],
        disease=pred_result["disease"],
        confidence=pred_result["confidence"]
    )
    
    # Save Image and Heatmap to disk for persistence
    os.makedirs(settings.STORAGE_DIR, exist_ok=True)
    saved_img_path = os.path.join(settings.STORAGE_DIR, filename)
    pil_img.save(saved_img_path)
    image_url = f"/api/v1/uploads/{filename}"
    
    # 5. Retrieve Grounded Agricultural Knowledge
    disease_info = db.query(DiseaseKnowledge).filter(
        (DiseaseKnowledge.disease_code == pred_result["disease_code"]) |
        (DiseaseKnowledge.common_name.ilike(f"%{pred_result['disease']}%"))
    ).first()
    
    disease_knowledge_dict = None
    if disease_info:
        disease_knowledge_dict = {
            "disease_code": disease_info.disease_code,
            "crop": disease_info.crop,
            "common_name": disease_info.common_name,
            "scientific_name": disease_info.scientific_name,
            "pathogen_type": disease_info.pathogen_type,
            "description": disease_info.description,
            "symptoms": disease_info.symptoms,
            "prevention": disease_info.prevention,
            "cultural_control": disease_info.cultural_control,
            "organic_management": disease_info.organic_management,
            "chemical_guidance": disease_info.chemical_guidance,
            "environmental_factors": disease_info.environmental_factors,
            "monitoring_suggestions": disease_info.monitoring_suggestions,
            "sources": disease_info.sources
        }

    # 6. Database Persistence
    scan_record = Scan(
        user_id=current_user.id if current_user else None,
        image_filename=filename,
        image_url=image_url,
        is_leaf=quality_result["is_leaf_detected"],
        quality_status=quality_result["quality"],
        blur_score=quality_result["blur_score"],
        brightness_score=quality_result["brightness_score"],
        leaf_visibility=quality_result["leaf_visibility"],
        crop_detected=pred_result["crop"],
        disease_predicted=pred_result["disease"],
        confidence=pred_result["confidence"],
        confidence_tier=pred_result["confidence_badge"],
        severity_level=sev_result["severity_level"],
        affected_area_pct=sev_result["affected_area_pct"],
        visual_evidence=explain_result["focal_points"],
        is_demo=is_demo,
        model_version=pred_result["model_version"]
    )
    db.add(scan_record)
    db.commit()
    db.refresh(scan_record)
    
    # Store top 3 predictions in db
    for item in pred_result["top_predictions"]:
        p = Prediction(
            scan_id=scan_record.id,
            disease_name=item["disease"],
            confidence=item["confidence"],
            rank=item["rank"]
        )
        db.add(p)
    db.commit()

    return AnalysisReport(
        scan_id=scan_record.id,
        crop=pred_result["crop"],
        disease=pred_result["disease"],
        disease_code=pred_result["disease_code"],
        confidence=pred_result["confidence"],
        confidence_pct=pred_result["confidence_pct"],
        confidence_tier=pred_result["confidence_tier"],
        confidence_badge=pred_result["confidence_badge"],
        confidence_note=pred_result["confidence_note"],
        is_healthy=pred_result["is_healthy"],
        model_version=pred_result["model_version"],
        top_predictions=[PredictionItem(**p) for p in pred_result["top_predictions"]],
        quality=QualityAssessment(**quality_result),
        severity=SeverityResult(**sev_result),
        explainability=ExplainabilityResult(**explain_result),
        disease_knowledge=disease_knowledge_dict,
        image_url=image_url,
        is_demo=is_demo
    )
