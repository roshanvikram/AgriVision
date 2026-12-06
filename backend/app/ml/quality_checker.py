import cv2
import numpy as np
from PIL import Image
from typing import Dict, Any, Tuple
from app.core.config import settings

class ImageQualityChecker:
    """
    Performs real-world pre-flight computer vision quality assessment:
    1. Blur estimation via Variance of Laplacian
    2. Exposure & brightness distribution analysis via HSV
    3. Foliage / Leaf presence and contour size ratio
    4. Composition checks (sufficient leaf area vs empty/cluttered)
    """

    def __init__(self, blur_threshold: float = 60.0, min_leaf_ratio: float = 0.12):
        self.blur_threshold = blur_threshold
        self.min_leaf_ratio = min_leaf_ratio

    def assess_image(self, image_np: np.ndarray) -> Dict[str, Any]:
        """
        Assess an RGB image represented as a numpy array.
        Returns detailed scores and readiness flags.
        """
        h, w = image_np.shape[:2]
        total_pixels = h * w
        
        # Convert to BGR for OpenCV standard processing
        bgr = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)
        gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
        
        # 1. Blur Detection (Laplacian Variance)
        laplacian_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
        # Normalized blur score between 0.0 and 1.0 (typical sharp leaf image has var > 150)
        blur_score = min(1.0, round(laplacian_var / 250.0, 3))
        is_blurry = laplacian_var < self.blur_threshold
        
        # 2. Brightness & Exposure Analysis (HSV)
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
        v_channel = hsv[:, :, 2]
        mean_brightness = float(np.mean(v_channel))
        std_brightness = float(np.std(v_channel))
        
        # Normalized brightness score (ideal mean is ~110-180)
        if 80 <= mean_brightness <= 190:
            brightness_score = 0.95
            exposure_status = "optimal"
        elif 50 <= mean_brightness < 80 or 190 < mean_brightness <= 225:
            brightness_score = 0.70
            exposure_status = "marginal"
        elif mean_brightness < 50:
            brightness_score = 0.35
            exposure_status = "underexposed"
        else:
            brightness_score = 0.30
            exposure_status = "overexposed"
            
        # 3. Leaf / Foliage Area Ratio (Green and Foliage Necrosis HSV Masks)
        # Green range (healthy plant tissue)
        lower_green = np.array([25, 30, 30])
        upper_green = np.array([95, 255, 255])
        green_mask = cv2.inRange(hsv, lower_green, upper_green)
        
        # Brown / Yellow / Necrotic range (diseased foliage)
        lower_brown = np.array([10, 30, 25])
        upper_brown = np.array([25, 255, 220])
        brown_mask = cv2.inRange(hsv, lower_brown, upper_brown)
        
        foliage_mask = cv2.bitwise_or(green_mask, brown_mask)
        leaf_pixels = int(cv2.countNonZero(foliage_mask))
        leaf_ratio = round(leaf_pixels / total_pixels, 3)
        
        # Normalized leaf visibility score
        leaf_visibility_score = min(1.0, round(leaf_ratio / 0.5, 3))
        has_sufficient_leaf = leaf_ratio >= self.min_leaf_ratio
        
        # 4. Overall Decision Logic
        warnings = []
        if is_blurry:
            warnings.append("Image appears blurry. Ensure camera focus is sharp on leaf texture.")
        if exposure_status == "underexposed":
            warnings.append("Lighting is too dark. Capture image in bright, indirect natural light.")
        elif exposure_status == "overexposed":
            warnings.append("Image is overexposed or washed out by direct flash or sunlight.")
        if not has_sufficient_leaf:
            warnings.append("Leaf occupies too little of the frame or non-plant objects dominate.")
            
        if len(warnings) == 0:
            quality = "good"
            ready = True
            recommendation = "Image quality is optimal for reliable AI disease diagnosis."
        elif len(warnings) == 1 and not (is_blurry and leaf_ratio < 0.08):
            quality = "acceptable"
            ready = True
            recommendation = "Image quality is acceptable, but results may have lower confidence. " + warnings[0]
        else:
            quality = "poor"
            ready = False
            recommendation = "The image may produce an unreliable prediction. " + " ".join(warnings)
            
        return {
            "quality": quality,
            "ready_for_prediction": ready,
            "blur_score": blur_score,
            "laplacian_variance": round(laplacian_var, 1),
            "brightness_score": brightness_score,
            "mean_brightness": round(mean_brightness, 1),
            "exposure_status": exposure_status,
            "leaf_visibility": leaf_visibility_score,
            "leaf_area_ratio": leaf_ratio,
            "is_leaf_detected": bool(leaf_pixels > 0.05 * total_pixels),
            "warnings": warnings,
            "recommendation": recommendation
        }

quality_checker = ImageQualityChecker()
