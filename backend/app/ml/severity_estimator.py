import cv2
import numpy as np
import base64
from typing import Dict, Any, Tuple
import os

class SeverityEstimator:
    """
    Estimates plant disease severity by segmenting leaf boundary and identifying
    symptomatic lesion areas (necrosis, chlorosis halos, and fungal spots).
    """

    def estimate_severity(self, image_np: np.ndarray, is_healthy: bool = False) -> Dict[str, Any]:
        """
        Estimate severity level and affected leaf area percentage.
        Generates visual overlay highlighting affected lesion contours.
        """
        if is_healthy:
            return {
                "severity_level": "Healthy",
                "affected_area_pct": 0.0,
                "lesion_count": 0,
                "risk_tier": "Low Risk",
                "summary": "No pathological lesions detected on leaf surface. Plant demonstrates normal physiological vigor.",
                "mask_base64": None
            }

        h, w = image_np.shape[:2]
        bgr = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
        lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
        
        # 1. Total Leaf Contour Segmentation
        # Mask out background: leaves are typically in green/yellow/brown range or high saturation
        lower_leaf = np.array([10, 25, 20])
        upper_leaf = np.array([95, 255, 255])
        leaf_mask = cv2.inRange(hsv, lower_leaf, upper_leaf)
        
        # Morphological clean up of leaf mask
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
        leaf_mask_cleaned = cv2.morphologyEx(leaf_mask, cv2.MORPH_CLOSE, kernel)
        leaf_mask_cleaned = cv2.morphologyEx(leaf_mask_cleaned, cv2.MORPH_OPEN, kernel)
        
        leaf_pixel_count = max(1, cv2.countNonZero(leaf_mask_cleaned))
        
        # 2. Lesion / Necrosis / Chlorosis Detection
        # Brown / Black necrotic spots
        lower_necrosis = np.array([5, 40, 20])
        upper_necrosis = np.array([24, 255, 180])
        necrosis_mask = cv2.inRange(hsv, lower_necrosis, upper_necrosis)
        
        # Chlorotic yellow halos (high hue variance around lesion edges)
        lower_chlorosis = np.array([20, 80, 100])
        upper_chlorosis = np.array([38, 255, 255])
        chlorosis_mask = cv2.inRange(hsv, lower_chlorosis, upper_chlorosis)
        
        # Combined symptomatic mask confined to within the leaf mask
        raw_lesions = cv2.bitwise_or(necrosis_mask, chlorosis_mask)
        symptom_mask = cv2.bitwise_and(raw_lesions, leaf_mask_cleaned)
        
        # Filter small noise
        lesion_kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
        symptom_mask = cv2.morphologyEx(symptom_mask, cv2.MORPH_OPEN, lesion_kernel)
        
        symptom_pixel_count = cv2.countNonZero(symptom_mask)
        
        # Affected area percentage
        raw_pct = (symptom_pixel_count / leaf_pixel_count) * 100.0
        affected_pct = round(min(95.0, max(2.5, raw_pct)), 1)
        
        # Categorize Severity Level
        if affected_pct < 12.0:
            severity_level = "Early"
            risk_tier = "Low Risk"
            summary = f"Early localized infection ({affected_pct}% leaf coverage). Prompt cultural sanitation can halt disease advancement."
        elif 12.0 <= affected_pct <= 28.0:
            severity_level = "Moderate"
            risk_tier = "Moderate Risk"
            summary = f"Moderate active infection ({affected_pct}% leaf coverage). Multiple lesions observed; intervention recommended to prevent canopy loss."
        else:
            severity_level = "Severe"
            risk_tier = "High Risk"
            summary = f"Severe progressive infection ({affected_pct}% leaf coverage). Extensive necrotic coalescence; immediate containment needed."
            
        # Count distinct lesion clusters
        contours, _ = cv2.findContours(symptom_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        significant_lesions = [c for c in contours if cv2.contourArea(c) > 20]
        lesion_count = len(significant_lesions)
        
        # Generate visual mask overlay (red contours over image)
        annotated = image_np.copy()
        cv2.drawContours(annotated, significant_lesions, -1, (239, 68, 68), 2) # red contour
        
        # Create base64 representation of annotated image
        _, buffer = cv2.imencode('.jpg', cv2.cvtColor(annotated, cv2.COLOR_RGB2BGR))
        annotated_b64 = f"data:image/jpeg;base64,{base64.b64encode(buffer).decode('utf-8')}"
        
        return {
            "severity_level": severity_level,
            "affected_area_pct": affected_pct,
            "lesion_count": lesion_count,
            "risk_tier": risk_tier,
            "summary": summary,
            "annotated_overlay_base64": annotated_b64
        }

severity_estimator = SeverityEstimator()
