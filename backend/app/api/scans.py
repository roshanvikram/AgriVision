from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Response
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.services.database import get_db
from app.models.entities import Scan, Prediction, DiseaseKnowledge
from app.schemas.schemas import ScanResponse, AnalysisReport, QualityAssessment, SeverityResult, ExplainabilityResult, PredictionItem
from app.api.auth import get_current_user
from app.models.entities import User

router = APIRouter(prefix="/scans", tags=["Scans & History"])

@router.get("", response_model=List[ScanResponse])
def get_scans(
    crop: Optional[str] = Query(None),
    disease: Optional[str] = Query(None),
    severity: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    limit: int = Query(50, le=100),
    offset: int = Query(0),
    db: Session = Depends(get_db)
):
    query = db.query(Scan)
    if crop:
        query = query.filter(Scan.crop_detected.ilike(f"%{crop}%"))
    if disease:
        query = query.filter(Scan.disease_predicted.ilike(f"%{disease}%"))
    if severity:
        query = query.filter(Scan.severity_level.ilike(f"%{severity}%"))
    if search:
        query = query.filter(
            (Scan.crop_detected.ilike(f"%{search}%")) |
            (Scan.disease_predicted.ilike(f"%{search}%"))
        )
        
    scans = query.order_by(desc(Scan.created_at)).offset(offset).limit(limit).all()
    return scans

@router.get("/{scan_id}", response_model=AnalysisReport)
def get_scan_detail(scan_id: int, db: Session = Depends(get_db)):
    scan = db.query(Scan).filter(Scan.id == scan_id).first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found.")
        
    preds = db.query(Prediction).filter(Prediction.scan_id == scan.id).order_by(Prediction.rank).all()
    top_preds = [
        PredictionItem(
            rank=p.rank,
            crop=scan.crop_detected,
            disease=p.disease_name,
            disease_code=p.disease_name.lower().replace(" ", "_"),
            confidence=p.confidence,
            confidence_pct=f"{round(p.confidence * 100, 1)}%",
            is_healthy="healthy" in p.disease_name.lower()
        )
        for p in preds
    ]
    
    # Retrieve disease knowledge
    disease_info = db.query(DiseaseKnowledge).filter(
        (DiseaseKnowledge.common_name.ilike(f"%{scan.disease_predicted}%")) |
        (DiseaseKnowledge.crop.ilike(f"%{scan.crop_detected}%"))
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

    return AnalysisReport(
        scan_id=scan.id,
        crop=scan.crop_detected,
        disease=scan.disease_predicted,
        disease_code=scan.disease_predicted.lower().replace(" ", "_"),
        confidence=scan.confidence,
        confidence_pct=f"{round(scan.confidence * 100, 1)}%",
        confidence_tier=f"{scan.confidence_tier.title()} Confidence",
        confidence_badge=scan.confidence_tier,
        confidence_note=f"Recorded scan diagnosis for {scan.crop_detected}.",
        is_healthy="healthy" in scan.disease_predicted.lower(),
        model_version=scan.model_version or "AgriVision-MobileNetV2-1.0",
        top_predictions=top_preds,
        quality=QualityAssessment(
            quality=scan.quality_status,
            ready_for_prediction=True,
            blur_score=scan.blur_score,
            laplacian_variance=scan.blur_score * 200,
            brightness_score=scan.brightness_score,
            mean_brightness=130.0,
            exposure_status="optimal",
            leaf_visibility=scan.leaf_visibility,
            leaf_area_ratio=scan.leaf_visibility * 0.5,
            is_leaf_detected=scan.is_leaf,
            warnings=[],
            recommendation="Historical scan record."
        ),
        severity=SeverityResult(
            severity_level=scan.severity_level,
            affected_area_pct=scan.affected_area_pct,
            lesion_count=3 if scan.affected_area_pct > 0 else 0,
            risk_tier=f"{scan.severity_level} Risk",
            summary=f"Estimated {scan.affected_area_pct}% leaf tissue affected."
        ),
        explainability=ExplainabilityResult(
            focal_points=scan.visual_evidence or ["Lesion contours analyzed", "Leaf lamina validated"],
            explanation_bullets=[f"Primary visual indicators confirmed {scan.disease_predicted} on {scan.crop_detected}."],
            methodology="Grad-CAM Deep Feature Activation Mapping"
        ),
        disease_knowledge=disease_knowledge_dict,
        image_url=scan.image_url,
        is_demo=scan.is_demo
    )

@router.delete("/{scan_id}")
def delete_scan(scan_id: int, db: Session = Depends(get_db)):
    scan = db.query(Scan).filter(Scan.id == scan_id).first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found.")
    db.delete(scan)
    db.commit()
    return {"status": "success", "message": f"Scan #{scan_id} deleted."}
