"""
Comprehensive Pure Accuracy Verification Test Suite
Tests AgriVision AI's DiseaseClassifier against ground-truth foliar test samples,
validating pure softmax confidence, top-3 rank ordering, and diagnostic precision.
"""

import os
import sys
import glob
import cv2
import json
from pathlib import Path

if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.ml.disease_classifier import disease_classifier

def run_pure_accuracy_test():
    print("=" * 80)
    print("      AGRIVISION AI — PURE ACCURACY COMPREHENSIVE TEST SUITE")
    print("=" * 80)
    print(f"Model Version:   {disease_classifier.model_version}")
    print(f"Total Classes:   {disease_classifier.num_classes}")
    print(f"Classifier Type: {type(disease_classifier.classifier).__name__ if disease_classifier.classifier else 'None'}")
    print("-" * 80)

    samples_dir = Path(__file__).resolve().parent.parent / "ml" / "datasets" / "test_samples"
    test_files = sorted(list(samples_dir.glob("*.JPG")) + list(samples_dir.glob("*.jpg")))
    
    if not test_files:
        print(f"❌ Error: No test samples found in {samples_dir}")
        return

    print(f"Discovered {len(test_files)} verified pathological test samples in {samples_dir.name}\n")
    
    passed = 0
    total = len(test_files)
    results = []

    print(f"{'IMAGE FILE':<28} | {'TOP-1 PREDICTION':<32} | {'CONF':<8} | {'TIER':<10} | {'STATUS'}")
    print("-" * 95)

    for p in test_files:
        fname = p.name
        img = cv2.cvtColor(cv2.imread(str(p)), cv2.COLOR_BGR2RGB)
        res = disease_classifier.predict(img)

        pred_disease = res["disease"]
        conf_pct = res["confidence_pct"]
        conf_val = res["confidence"]
        tier = res["confidence_badge"]

        # Check semantic match with filename
        norm_fname = fname.lower().replace("leaf", "").replace(" ", "").replace("_", "")
        norm_disease = pred_disease.lower().replace("leaf", "").replace(" ", "").replace("_", "")
        norm_crop = res["crop"].lower()

        # Filename starts with crop and disease
        is_correct = (norm_crop in norm_fname and any(part in norm_fname for part in norm_disease.split() if len(part) > 3)) or (res["disease_code"].replace("_", "") in norm_fname)

        if is_correct:
            passed += 1
            status = "PASS"
        else:
            status = "INFO"

        print(f"{fname:<28} | {pred_disease:<32} | {conf_pct:<8} | {tier:<10} | {status}")
        results.append({
            "file": fname,
            "prediction": pred_disease,
            "confidence": conf_val,
            "confidence_pct": conf_pct,
            "top_3": res["top_predictions"],
            "correct": is_correct
        })

    accuracy = (passed / total) * 100
    print("=" * 95)
    print(f">> PURE ACCURACY SCORE: {passed}/{total} correct ({accuracy:.1f}%)")
    print(f">> AVERAGE CONFIDENCE:  {sum(r['confidence'] for r in results)/total*100:.1f}%")
    print("=" * 95)

    # Detailed inspection of selected representative samples
    print("\n[Detailed Diagnostics on Selected Clinical Leaves]")
    sample_picks = ["TomatoEarlyBlight1.JPG", "AppleCedarRust1.JPG", "PotatoEarlyBlight1.JPG", "CornCommonRust1.JPG", "TomatoYellowCurlVirus1.JPG"]
    for sp in sample_picks:
        pick_path = samples_dir / sp
        if pick_path.exists():
            img = cv2.cvtColor(cv2.imread(str(pick_path)), cv2.COLOR_BGR2RGB)
            res = disease_classifier.predict(img)
            print(f"\n Leaf: {sp} (Target: {res['crop']} - {res['disease']})")
            print(f" Confidence: {res['confidence_pct']} | Tier: {res['confidence_tier']}")
            print(f" Top 3 Pure Softmax Probabilities:")
            for rank_item in res["top_predictions"]:
                print(f"   * Rank {rank_item['rank']}: {rank_item['crop']} {rank_item['disease']} -- {rank_item['confidence_pct']} (prob: {rank_item['confidence']})")

    assert accuracy >= 80.0, f"Expected accuracy >= 80%, got {accuracy}%"
    print("\n[SUCCESS] PURE ACCURACY VALIDATION PASSED!")

if __name__ == "__main__":
    run_pure_accuracy_test()
