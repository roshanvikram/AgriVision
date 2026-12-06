import sys
from pathlib import Path
import cv2

if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.ml.disease_classifier import disease_classifier
from app.ml.quality_checker import quality_checker
from app.ml.severity_estimator import severity_estimator
from app.ml.gradcam import gradcam_explainer

sample_path = Path(__file__).resolve().parent.parent / "ml" / "datasets" / "test_samples" / "TomatoEarlyBlight1.JPG"
img = cv2.cvtColor(cv2.imread(str(sample_path)), cv2.COLOR_BGR2RGB)

q = quality_checker.assess_image(img)
p = disease_classifier.predict(img)
s = severity_estimator.estimate_severity(img, is_healthy=p["is_healthy"])
g = gradcam_explainer.generate_explanation(img, p["crop"], p["disease"], p["confidence"])

print("=" * 60)
print("E2E PIPELINE EXECUTION SUMMARY")
print("=" * 60)
print(f"Quality Check:      {q['quality']} (Ready: {q['ready_for_prediction']})")
print(f"Top-1 Prediction:   {p['crop']} - {p['disease']} ({p['confidence_pct']})")
print(f"Confidence Tier:    {p['confidence_tier']}")
print(f"Severity Level:     {s['severity_level']} ({s['affected_area_pct']}%)")
print(f"GradCAM Heatmap:    {len(g['heatmap_base64'])} chars base64")
print(f"Top 3 Probabilities:")
for pred in p["top_predictions"]:
    print(f"  Rank {pred['rank']}: {pred['disease']} -> {pred['confidence_pct']} (prob: {pred['confidence']})")
print("=" * 60)
print("[PASS] Complete pipeline runs seamlessly!")
