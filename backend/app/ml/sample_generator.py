import os
import cv2
import numpy as np

def generate_sample_leaves(output_dir: str):
    os.makedirs(output_dir, exist_ok=True)
    
    samples = [
        ("tomato_early_blight.jpg", "Tomato Early Blight", "Alternaria solani", "blight"),
        ("tomato_healthy.jpg", "Tomato Healthy", "Healthy Leaf", "healthy"),
        ("corn_leaf_blight.jpg", "Corn Northern Leaf Blight", "Exserohilum turcicum", "streak"),
        ("apple_scab.jpg", "Apple Scab", "Venturia inaequalis", "scab"),
        ("grape_black_rot.jpg", "Grape Black Rot", "Guignardia bidwellii", "rot"),
        ("pepper_bacterial_spot.jpg", "Pepper Bacterial Spot", "Xanthomonas", "spots")
    ]
    
    for filename, name, pathogen, pattern in samples:
        filepath = os.path.join(output_dir, filename)
        if os.path.exists(filepath):
            continue
            
        # Canvas: 512x512 with natural off-white background
        canvas = np.ones((512, 512, 3), dtype=np.uint8) * 242
        
        # Center of leaf
        cx, cy = 256, 256
        
        # Draw leaf lamina base (green elliptical leaf contour with veins)
        leaf_color = (48, 142, 62) if pattern != "healthy" else (42, 175, 58) # BGR
        axes = (140, 200) if pattern != "streak" else (85, 230)
        angle = 15
        
        # Draw main leaf silhouette
        cv2.ellipse(canvas, (cx, cy), axes, angle, 0, 360, leaf_color, -1)
        
        # Subtle texture noise on leaf
        noise = np.random.normal(0, 12, (512, 512, 3)).astype(np.int16)
        mask = np.zeros((512, 512), dtype=np.uint8)
        cv2.ellipse(mask, (cx, cy), axes, angle, 0, 360, 255, -1)
        
        leaf_region = canvas.astype(np.int16) + noise
        leaf_region = np.clip(leaf_region, 0, 255).astype(np.uint8)
        canvas[mask > 0] = leaf_region[mask > 0]
        
        # Draw main central vein and lateral branches
        vein_color = (65, 185, 80)
        cv2.line(canvas, (cx - 15, cy + 180), (cx + 10, cy - 170), vein_color, 4)
        for offset_y in [-110, -50, 10, 70, 130]:
            cv2.line(canvas, (cx, cy + offset_y), (cx - 95, cy + offset_y - 25), vein_color, 2)
            cv2.line(canvas, (cx, cy + offset_y), (cx + 95, cy + offset_y - 25), vein_color, 2)
            
        # Add Disease Lesion Patterns
        if pattern == "blight":
            # Concentric target-board rings with yellow halos
            lesion_centers = [(220, 210), (280, 290), (210, 310)]
            for lx, ly in lesion_centers:
                # Chlorotic yellow halo
                cv2.circle(canvas, (lx, ly), 42, (60, 205, 225), -1) # Yellow BGR
                # Brown outer necrotic ring
                cv2.circle(canvas, (lx, ly), 32, (35, 75, 120), -1) # Brown BGR
                # Inner concentric ring
                cv2.circle(canvas, (lx, ly), 22, (55, 95, 150), 3)
                # Dark necrotic center
                cv2.circle(canvas, (lx, ly), 12, (20, 45, 80), -1)
                
        elif pattern == "streak":
            # Cigar-shaped necrotic streaks running parallel
            cv2.ellipse(canvas, (245, 230), (18, 90), 12, 0, 360, (50, 135, 175), -1) # Tan/brown
            cv2.ellipse(canvas, (245, 230), (10, 70), 12, 0, 360, (25, 65, 95), -1)
            cv2.ellipse(canvas, (270, 320), (14, 65), 18, 0, 360, (40, 110, 145), -1)
            
        elif pattern == "scab":
            # Olive-brown circular corky patches
            for sx, sy, r in [(230, 220, 26), (275, 260, 22), (215, 300, 30), (265, 180, 18)]:
                cv2.circle(canvas, (sx, sy), r + 4, (50, 180, 200), -1) # chlorosis
                cv2.circle(canvas, (sx, sy), r, (30, 65, 75), -1) # Olive dark scab
                # Speckled texture
                cv2.circle(canvas, (sx + 4, sy - 3), r // 2, (20, 45, 55), -1)
                
        elif pattern == "rot":
            # Dark necrotic spots with black pycnidia specks
            for rx, ry in [(230, 210), (280, 260), (220, 310), (290, 330)]:
                cv2.circle(canvas, (rx, ry), 28, (45, 130, 170), -1) # Reddish-brown
                cv2.circle(canvas, (rx, ry), 20, (20, 40, 60), -1) # Dark core
                # Tiny black pycnidia points
                for dx, dy in [(-5, -4), (3, 5), (-4, 6), (5, -3)]:
                    cv2.circle(canvas, (rx + dx, ry + dy), 2, (10, 10, 15), -1)
                    
        elif pattern == "spots":
            # Small angular water soaked blisters turning dark brown
            np.random.seed(42)
            for _ in range(24):
                px = np.random.randint(180, 330)
                py = np.random.randint(150, 370)
                rad = np.random.randint(5, 12)
                cv2.circle(canvas, (px, py), rad + 3, (80, 210, 220), -1) # Yellow margin
                cv2.circle(canvas, (px, py), rad, (25, 50, 70), -1) # Dark brown spot
                
        cv2.imwrite(filepath, canvas)

if __name__ == "__main__":
    generate_sample_leaves("./uploads/samples")
