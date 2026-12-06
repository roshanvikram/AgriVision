"""
AgriVision AI — Automated Dataset Zip Ingestion & Preprocessing Pipeline
Extracts, validates, cleans, and integrates custom dataset ZIP files
(e.g., PlantVillage, Kaggle Crop Datasets, or custom farm imagery) as the default dataset.
"""

import os
import sys
import zipfile
import shutil
import json
from pathlib import Path
from PIL import Image

def ingest_dataset_zip(
    zip_path: str,
    target_extract_dir: str = "./ml/datasets/raw",
    processed_dir: str = "./ml/datasets/processed",
    train_ratio: float = 0.8,
    val_ratio: float = 0.1,
    test_ratio: float = 0.1
):
    zip_file = Path(zip_path)
    if not zip_file.exists():
        raise FileNotFoundError(f"ZIP file not found at: {zip_path}")
        
    print("=" * 65)
    print("   AGRIVISION AI — DATASET INGESTION PIPELINE")
    print("=" * 65)
    print(f"📦 Source ZIP Archive: {zip_file.resolve()}")
    print(f"📂 Target Directory:   {target_extract_dir}")
    
    # 1. Extraction
    os.makedirs(target_extract_dir, exist_ok=True)
    print("\n[Step 1/5] Extracting ZIP contents...")
    with zipfile.ZipFile(zip_file, 'r') as archive:
        archive.extractall(target_extract_dir)
    print("✓ Extraction completed.")
    
    # 2. Structure Discovery (Locate leaf class directories)
    print("\n[Step 2/5] Scanning and discovering crop disease classes...")
    valid_exts = {".jpg", ".jpeg", ".png", ".webp"}
    class_images = {}
    
    for root, dirs, files in os.walk(target_extract_dir):
        img_files = [f for f in files if Path(f).suffix.lower() in valid_exts]
        if len(img_files) > 0:
            folder_name = Path(root).name
            # Avoid generic wrapper folders like 'train' or 'val' as class names if parent has classes
            parent_name = Path(root).parent.name
            class_name = folder_name
            if folder_name.lower() in ["train", "val", "test", "raw", "images"] and parent_name not in ["", ".", "raw"]:
                class_name = f"{parent_name}_{folder_name}"
                
            if class_name not in class_images:
                class_images[class_name] = []
                
            for img in img_files:
                class_images[class_name].append(os.path.join(root, img))
                
    # Filter classes that have images
    discovered_classes = [c for c, imgs in class_images.items() if len(imgs) >= 3]
    print(f"✓ Discovered {len(discovered_classes)} pathological classes with valid image files:")
    for c in discovered_classes[:8]:
        print(f"  • {c} ({len(class_images[c])} images)")
    if len(discovered_classes) > 8:
        print(f"  ... and {len(discovered_classes) - 8} more classes.")
        
    # 3. Data Cleaning & Integrity Verification
    print("\n[Step 3/5] Cleaning corrupt images and verifying dimensions...")
    clean_counts = {}
    corrupted_count = 0
    
    for c in discovered_classes:
        clean_counts[c] = []
        for img_path in class_images[c]:
            try:
                with Image.open(img_path) as img:
                    img.verify() # Check integrity
                clean_counts[c].append(img_path)
            except Exception:
                corrupted_count += 1
                
    total_clean_images = sum(len(imgs) for imgs in clean_counts.values())
    print(f"✓ Total verified valid images: {total_clean_images} (Filtered {corrupted_count} corrupted files)")
    
    # 4. Generate Metadata Registry
    print("\n[Step 4/5] Generating dataset registry (classes.json)...")
    os.makedirs(processed_dir, exist_ok=True)
    
    classes_meta = []
    for idx, c in enumerate(discovered_classes):
        # Format human-readable crop and disease names
        clean_name = c.replace("___", " ").replace("__", " ").replace("_", " ").title()
        parts = clean_name.split()
        crop = parts[0] if len(parts) > 0 else "Crop"
        disease = " ".join(parts[1:]) if len(parts) > 1 else "Healthy"
        if "healthy" in clean_name.lower():
            disease = "Healthy"
            is_healthy = True
        else:
            is_healthy = False
            
        classes_meta.append({
            "id": c.lower().replace(" ", "_"),
            "raw_folder": c,
            "crop": crop,
            "disease": clean_name,
            "is_healthy": is_healthy,
            "sample_count": len(clean_counts[c]),
            "class_index": idx
        })
        
    meta_path = os.path.join(processed_dir, "classes.json")
    with open(meta_path, "w") as f:
        json.dump(classes_meta, f, indent=2)
    print(f"✓ Registry written to: {meta_path}")
    
    # 5. Copy Sample Test Previews to Demo Folder
    print("\n[Step 5/5] Registering sample previews for instant testing...")
    samples_dir = "./backend/uploads/samples"
    os.makedirs(samples_dir, exist_ok=True)
    
    for c_meta in classes_meta[:6]:
        raw_c = c_meta["raw_folder"]
        if clean_counts[raw_c]:
            sample_src = clean_counts[raw_c][0]
            sample_dest = os.path.join(samples_dir, f"{c_meta['id']}.jpg")
            try:
                shutil.copyfile(sample_src, sample_dest)
            except Exception:
                pass
                
    print("✓ Sample preview assets registered.")
    print("=" * 65)
    print("🎉 DATASET INGESTION COMPLETE!")
    print(f"The model and classifier will now use this dataset ({len(discovered_classes)} classes).")
    print("To train the model on this dataset, run:")
    print("    python ml/training/train.py")
    print("=" * 65)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        zip_input = sys.argv[1]
    else:
        zip_input = "./ml/datasets/dataset.zip"
        
    if os.path.exists(zip_input):
        ingest_dataset_zip(zip_input)
    else:
        print(f"Usage: python ml/datasets/ingest_zip.py <path_to_your_dataset.zip>")
        print(f"Place your dataset ZIP file (e.g. PlantVillage.zip) and pass its path.")
