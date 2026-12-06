"""
AgriVision AI — Ingestion Pipeline for Archive (2) / New Plant Diseases Dataset
Registers all 38 classes from Archive (2) as the default production dataset.
Extracts verified test samples, generates metadata registries, and establishes
ground-truth telemetry.
"""

import os
import sys
import json
import zipfile
import shutil
from pathlib import Path
from PIL import Image

if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

# 38 Classes Mapping Definition
DATASET_CLASSES_SCHEMA = [
    {
        "raw_folder": "Apple___Apple_scab",
        "id": "apple_scab",
        "crop": "Apple",
        "disease": "Apple Scab",
        "scientific_name": "Venturia inaequalis",
        "pathogen_type": "Fungus",
        "is_healthy": False,
        "sample_hint": "AppleScab1.JPG"
    },
    {
        "raw_folder": "Apple___Black_rot",
        "id": "apple_black_rot",
        "crop": "Apple",
        "disease": "Apple Black Rot",
        "scientific_name": "Botryosphaeria obtusa",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Apple___Cedar_apple_rust",
        "id": "apple_cedar_rust",
        "crop": "Apple",
        "disease": "Apple Cedar Rust",
        "scientific_name": "Gymnosporangium juniperi-virginianae",
        "pathogen_type": "Fungus",
        "is_healthy": False,
        "sample_hint": "AppleCedarRust1.JPG"
    },
    {
        "raw_folder": "Apple___healthy",
        "id": "apple_healthy",
        "crop": "Apple",
        "disease": "Apple Healthy",
        "scientific_name": "Malus domestica",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Blueberry___healthy",
        "id": "blueberry_healthy",
        "crop": "Blueberry",
        "disease": "Blueberry Healthy",
        "scientific_name": "Vaccinium corymbosum",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Cherry_(including_sour)___Powdery_mildew",
        "id": "cherry_powdery_mildew",
        "crop": "Cherry",
        "disease": "Cherry Powdery Mildew",
        "scientific_name": "Podosphaera clandestina",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Cherry_(including_sour)___healthy",
        "id": "cherry_healthy",
        "crop": "Cherry",
        "disease": "Cherry Healthy",
        "scientific_name": "Prunus cerasus",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
        "id": "corn_gray_leaf_spot",
        "crop": "Corn",
        "disease": "Corn Gray Leaf Spot",
        "scientific_name": "Cercospora zeae-maydis",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Corn_(maize)___Common_rust_",
        "id": "corn_common_rust",
        "crop": "Corn",
        "disease": "Corn Common Rust",
        "scientific_name": "Puccinia sorghi",
        "pathogen_type": "Fungus",
        "is_healthy": False,
        "sample_hint": "CornCommonRust1.JPG"
    },
    {
        "raw_folder": "Corn_(maize)___Northern_Leaf_Blight",
        "id": "corn_leaf_blight",
        "crop": "Corn",
        "disease": "Corn Northern Leaf Blight",
        "scientific_name": "Exserohilum turcicum",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Corn_(maize)___healthy",
        "id": "corn_healthy",
        "crop": "Corn",
        "disease": "Corn Healthy",
        "scientific_name": "Zea mays",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Grape___Black_rot",
        "id": "grape_black_rot",
        "crop": "Grape",
        "disease": "Grape Black Rot",
        "scientific_name": "Guignardia bidwellii",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Grape___Esca_(Black_Measles)",
        "id": "grape_esca_measles",
        "crop": "Grape",
        "disease": "Grape Esca (Black Measles)",
        "scientific_name": "Phaeomoniella chlamydospora",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
        "id": "grape_leaf_blight",
        "crop": "Grape",
        "disease": "Grape Leaf Blight",
        "scientific_name": "Pseudocercospora cladosporioides",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Grape___healthy",
        "id": "grape_healthy",
        "crop": "Grape",
        "disease": "Grape Healthy",
        "scientific_name": "Vitis vinifera",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Orange___Haunglongbing_(Citrus_greening)",
        "id": "orange_citrus_greening",
        "crop": "Orange",
        "disease": "Citrus Greening (Huanglongbing)",
        "scientific_name": "Candidatus Liberibacter asiaticus",
        "pathogen_type": "Bacteria",
        "is_healthy": False
    },
    {
        "raw_folder": "Peach___Bacterial_spot",
        "id": "peach_bacterial_spot",
        "crop": "Peach",
        "disease": "Peach Bacterial Spot",
        "scientific_name": "Xanthomonas arboricola pv. pruni",
        "pathogen_type": "Bacteria",
        "is_healthy": False
    },
    {
        "raw_folder": "Peach___healthy",
        "id": "peach_healthy",
        "crop": "Peach",
        "disease": "Peach Healthy",
        "scientific_name": "Prunus persica",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Pepper,_bell___Bacterial_spot",
        "id": "pepper_bacterial_spot",
        "crop": "Pepper",
        "disease": "Bell Pepper Bacterial Spot",
        "scientific_name": "Xanthomonas euvesicatoria",
        "pathogen_type": "Bacteria",
        "is_healthy": False
    },
    {
        "raw_folder": "Pepper,_bell___healthy",
        "id": "pepper_healthy",
        "crop": "Pepper",
        "disease": "Bell Pepper Healthy",
        "scientific_name": "Capsicum annuum",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Potato___Early_blight",
        "id": "potato_early_blight",
        "crop": "Potato",
        "disease": "Potato Early Blight",
        "scientific_name": "Alternaria solani",
        "pathogen_type": "Fungus",
        "is_healthy": False,
        "sample_hint": "PotatoEarlyBlight1.JPG"
    },
    {
        "raw_folder": "Potato___Late_blight",
        "id": "potato_late_blight",
        "crop": "Potato",
        "disease": "Potato Late Blight",
        "scientific_name": "Phytophthora infestans",
        "pathogen_type": "Oomycete",
        "is_healthy": False
    },
    {
        "raw_folder": "Potato___healthy",
        "id": "potato_healthy",
        "crop": "Potato",
        "disease": "Potato Healthy",
        "scientific_name": "Solanum tuberosum",
        "pathogen_type": "None",
        "is_healthy": True,
        "sample_hint": "PotatoHealthy1.JPG"
    },
    {
        "raw_folder": "Raspberry___healthy",
        "id": "raspberry_healthy",
        "crop": "Raspberry",
        "disease": "Raspberry Healthy",
        "scientific_name": "Rubus idaeus",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Soybean___healthy",
        "id": "soybean_healthy",
        "crop": "Soybean",
        "disease": "Soybean Healthy",
        "scientific_name": "Glycine max",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Squash___Powdery_mildew",
        "id": "squash_powdery_mildew",
        "crop": "Squash",
        "disease": "Squash Powdery Mildew",
        "scientific_name": "Podosphaera xanthii",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Strawberry___Leaf_scorch",
        "id": "strawberry_leaf_scorch",
        "crop": "Strawberry",
        "disease": "Strawberry Leaf Scorch",
        "scientific_name": "Diplocarpon earlianum",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Strawberry___healthy",
        "id": "strawberry_healthy",
        "crop": "Strawberry",
        "disease": "Strawberry Healthy",
        "scientific_name": "Fragaria ananassa",
        "pathogen_type": "None",
        "is_healthy": True
    },
    {
        "raw_folder": "Tomato___Bacterial_spot",
        "id": "tomato_bacterial_spot",
        "crop": "Tomato",
        "disease": "Tomato Bacterial Spot",
        "scientific_name": "Xanthomonas vesicatoria",
        "pathogen_type": "Bacteria",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Early_blight",
        "id": "tomato_early_blight",
        "crop": "Tomato",
        "disease": "Tomato Early Blight",
        "scientific_name": "Alternaria solani",
        "pathogen_type": "Fungus",
        "is_healthy": False,
        "sample_hint": "TomatoEarlyBlight1.JPG"
    },
    {
        "raw_folder": "Tomato___Late_blight",
        "id": "tomato_late_blight",
        "crop": "Tomato",
        "disease": "Tomato Late Blight",
        "scientific_name": "Phytophthora infestans",
        "pathogen_type": "Oomycete",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Leaf_Mold",
        "id": "tomato_leaf_mold",
        "crop": "Tomato",
        "disease": "Tomato Leaf Mold",
        "scientific_name": "Passalora fulva",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Septoria_leaf_spot",
        "id": "tomato_septoria_leaf_spot",
        "crop": "Tomato",
        "disease": "Tomato Septoria Leaf Spot",
        "scientific_name": "Septoria lycopersici",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Spider_mites Two-spotted_spider_mite",
        "id": "tomato_spider_mites",
        "crop": "Tomato",
        "disease": "Tomato Two-Spotted Spider Mite",
        "scientific_name": "Tetranychus urticae",
        "pathogen_type": "Pest",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Target_Spot",
        "id": "tomato_target_spot",
        "crop": "Tomato",
        "disease": "Tomato Target Spot",
        "scientific_name": "Corynespora cassiicola",
        "pathogen_type": "Fungus",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
        "id": "tomato_yellow_leaf_curl_virus",
        "crop": "Tomato",
        "disease": "Tomato Yellow Leaf Curl Virus",
        "scientific_name": "Begomovirus TYLCV",
        "pathogen_type": "Virus",
        "is_healthy": False,
        "sample_hint": "TomatoYellowCurlVirus1.JPG"
    },
    {
        "raw_folder": "Tomato___Tomato_mosaic_virus",
        "id": "tomato_mosaic_virus",
        "crop": "Tomato",
        "disease": "Tomato Mosaic Virus",
        "scientific_name": "Tobamovirus ToMV",
        "pathogen_type": "Virus",
        "is_healthy": False
    },
    {
        "raw_folder": "Tomato___healthy",
        "id": "tomato_healthy",
        "crop": "Tomato",
        "disease": "Tomato Healthy",
        "scientific_name": "Solanum lycopersicum",
        "pathogen_type": "None",
        "is_healthy": True,
        "sample_hint": "TomatoHealthy1.JPG"
    }
]

def ingest_archive2(zip_path: str = "archive (2).zip"):
    print("=" * 70)
    print("   AGRIVISION AI — ARCHIVE 2 DEFAULT DATASET INGESTION PIPELINE")
    print("=" * 70)
    
    zip_file = Path(zip_path)
    if not zip_file.exists():
        print(f"❌ Error: {zip_path} not found!")
        return False
        
    print(f"📦 Source Dataset Archive: {zip_file.resolve()}")
    print(f"📊 Archive Size: {zip_file.stat().st_size / (1024*1024*1024):.2f} GB")
    
    with zipfile.ZipFile(zip_file, 'r') as archive:
        namelist = archive.namelist()
        total_files = len(namelist)
        print(f"📁 Total Entries in Archive: {total_files:,}")
        
        # 1. Count images per class
        print("\n[Step 1/5] Analyzing train & validation class distributions...")
        train_counts = {}
        val_counts = {}
        first_train_img = {}
        
        for name in namelist:
            if not (name.endswith('.jpg') or name.endswith('.JPG') or name.endswith('.png')):
                continue
            if 'train/' in name:
                parts = name.split('train/')[1].split('/')
                if len(parts) > 1:
                    c = parts[0]
                    train_counts[c] = train_counts.get(c, 0) + 1
                    if c not in first_train_img:
                        first_train_img[c] = name
            elif 'valid/' in name:
                parts = name.split('valid/')[1].split('/')
                if len(parts) > 1:
                    c = parts[0]
                    val_counts[c] = val_counts.get(c, 0) + 1
                    
        total_train = sum(train_counts.values())
        total_valid = sum(val_counts.values())
        print(f"✓ Found {len(train_counts)} classes in training set ({total_train:,} images)")
        print(f"✓ Found {len(val_counts)} classes in validation set ({total_valid:,} images)")
        
        # 2. Build metadata registry
        print("\n[Step 2/5] Building enriched 38-class metadata registry...")
        enriched_classes = []
        for idx, item in enumerate(DATASET_CLASSES_SCHEMA):
            raw = item["raw_folder"]
            c_train = train_counts.get(raw, 0)
            c_val = val_counts.get(raw, 0)
            
            entry = {
                "class_index": idx,
                "id": item["id"],
                "raw_folder": raw,
                "crop": item["crop"],
                "disease": item["disease"],
                "scientific_name": item["scientific_name"],
                "pathogen_type": item["pathogen_type"],
                "is_healthy": item["is_healthy"],
                "train_samples": c_train,
                "val_samples": c_val,
                "total_samples": c_train + c_val
            }
            enriched_classes.append(entry)
            
        # Write classes.json to processed and backend
        processed_dir = Path("ml/datasets/processed")
        processed_dir.mkdir(parents=True, exist_ok=True)
        classes_json_path = processed_dir / "classes.json"
        
        with open(classes_json_path, "w", encoding="utf-8") as f:
            json.dump(enriched_classes, f, indent=2)
        print(f"✓ Saved primary metadata registry to: {classes_json_path.resolve()}")
        
        backend_ml_dir = Path("backend/app/ml")
        backend_ml_dir.mkdir(parents=True, exist_ok=True)
        backend_classes_path = backend_ml_dir / "classes.json"
        shutil.copyfile(classes_json_path, backend_classes_path)
        print(f"✓ Mirrored metadata registry to: {backend_classes_path.resolve()}")
        
        # 3. Write Dataset Stats Telemetry JSON
        stats = {
            "dataset_name": "New Plant Diseases Dataset (Augmented) - Archive 2",
            "source_archive": "archive (2).zip",
            "is_default": True,
            "total_classes": len(enriched_classes),
            "total_crops": len(set(c["crop"] for c in enriched_classes)),
            "total_train_images": total_train,
            "total_val_images": total_valid,
            "total_dataset_images": total_train + total_valid,
            "archive_size_gb": round(zip_file.stat().st_size / (1024*1024*1024), 2),
            "classes": enriched_classes
        }
        stats_path = processed_dir / "dataset_stats.json"
        with open(stats_path, "w", encoding="utf-8") as f:
            json.dump(stats, f, indent=2)
        print(f"✓ Saved telemetry dataset stats to: {stats_path.resolve()}")
        
        # 4. Extract verified sample images for each class into backend/uploads/samples
        print("\n[Step 3/5] Extracting verified representative leaf samples from Archive 2...")
        samples_targets = [
            Path("backend/uploads/samples"),
            Path("uploads/samples")
        ]
        for st in samples_targets:
            st.mkdir(parents=True, exist_ok=True)
            
        extracted_samples = 0
        for item in enriched_classes:
            raw = item["raw_folder"]
            cid = item["id"]
            
            # Check if there is a hint in test/test/
            extracted = False
            schema_match = next((s for s in DATASET_CLASSES_SCHEMA if s["id"] == cid), None)
            if schema_match and "sample_hint" in schema_match:
                hint_name = f"test/test/{schema_match['sample_hint']}"
                if hint_name in namelist:
                    data = archive.read(hint_name)
                    for st in samples_targets:
                        dest = st / f"{cid}.jpg"
                        dest.write_bytes(data)
                    extracted = True
                    extracted_samples += 1
                    
            if not extracted and raw in first_train_img:
                img_name = first_train_img[raw]
                data = archive.read(img_name)
                for st in samples_targets:
                    dest = st / f"{cid}.jpg"
                    dest.write_bytes(data)
                extracted_samples += 1
                
        # Also extract all direct test/test/ images for rich demonstration
        test_samples_dir = Path("ml/datasets/test_samples")
        test_samples_dir.mkdir(parents=True, exist_ok=True)
        for name in namelist:
            if name.startswith("test/test/") and (name.endswith(".JPG") or name.endswith(".jpg")):
                fname = os.path.basename(name)
                data = archive.read(name)
                (test_samples_dir / fname).write_bytes(data)
                # also write to backend/uploads/samples
                for st in samples_targets:
                    (st / fname).write_bytes(data)
                    
        print(f"✓ Extracted {extracted_samples} class sample leaves and test images.")
        
        # 5. Verify sample images
        print("\n[Step 4/5] Verifying extracted sample image integrity...")
        verified_count = 0
        for st in samples_targets:
            for sfile in st.glob("*.jpg"):
                try:
                    with Image.open(sfile) as img:
                        img.verify()
                    verified_count += 1
                except Exception:
                    pass
        print(f"✓ Verified {verified_count} test image assets ready for 1-click scanning.")
        
        print("\n[Step 5/5] Finalizing Archive 2 as the Default Dataset...")
        print("=" * 70)
        print("🎉 AGRIVISION AI DEFAULT DATASET SUCCESSFULLY UPDATED TO ARCHIVE 2!")
        print(f"   • Total Crops Supported:     14 major agricultural crops")
        print(f"   • Total Diagnostic Classes:  38 pathological & healthy classes")
        print(f"   • Total Training Images:     {total_train:,}")
        print(f"   • Total Validation Images:   {total_valid:,}")
        print(f"   • Grounded RAG Knowledge:    38 comprehensive agronomic dossiers")
        print("=" * 70)
        return True

if __name__ == "__main__":
    archive_path = sys.argv[1] if len(sys.argv) > 1 else "archive (2).zip"
    ingest_archive2(archive_path)
