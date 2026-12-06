import numpy as np
from app.ml.quality_checker import quality_checker
from app.ml.disease_classifier import disease_classifier
from app.ml.severity_estimator import severity_estimator
from app.ml.gradcam import gradcam_explainer

def test_quality_checker_blur_and_exposure():
    # Create sharp test image
    sharp_img = np.zeros((300, 300, 3), dtype=np.uint8)
    sharp_img[50:250, 50:250] = [35, 150, 45] # green leaf
    sharp_img[100:150, 100:150] = [20, 60, 120] # brown spot
    
    res = quality_checker.assess_image(sharp_img)
    assert "quality" in res
    assert "blur_score" in res
    assert "brightness_score" in res
    assert "is_leaf_detected" in res
    assert isinstance(res["ready_for_prediction"], bool)

def test_disease_classifier_output():
    img = np.ones((224, 224, 3), dtype=np.uint8) * 128
    img[40:180, 40:180] = [40, 160, 50]
    
    pred = disease_classifier.predict(img)
    assert "crop" in pred
    assert "disease" in pred
    assert "confidence" in pred
    assert "confidence_tier" in pred
    assert len(pred["top_predictions"]) == 3
    assert 0.0 <= pred["confidence"] <= 1.0

def test_severity_estimator():
    img = np.ones((200, 200, 3), dtype=np.uint8) * 120
    # Green leaf with necrotic spot
    img[20:180, 20:180] = [45, 160, 50]
    img[70:110, 70:110] = [25, 70, 130] # necrotic spot
    
    sev = severity_estimator.estimate_severity(img, is_healthy=False)
    assert sev["severity_level"] in ["Healthy", "Early", "Moderate", "Severe"]
    assert 0.0 <= sev["affected_area_pct"] <= 100.0
    assert "risk_tier" in sev

def test_gradcam_explanation():
    img = np.ones((200, 200, 3), dtype=np.uint8) * 100
    cam = gradcam_explainer.generate_explanation(img, "Tomato", "Tomato Early Blight", 0.94)
    assert "focal_points" in cam
    assert len(cam["explanation_bullets"]) >= 1
    assert cam["heatmap_base64"].startswith("data:image/jpeg;base64,")
    assert cam["overlay_base64"].startswith("data:image/jpeg;base64,")
