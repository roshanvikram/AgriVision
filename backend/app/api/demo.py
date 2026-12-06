import os
import json
from fastapi import APIRouter
from app.core.config import settings

router = APIRouter(prefix="/demo", tags=["Demo Mode & Datasets"])

@router.get("/samples")
def get_demo_samples():
    """
    Returns curated demo leaf samples from Archive 2 (New Plant Diseases Dataset)
    for immediate judge and audience evaluation across 10 major crops.
    """
    samples = [
        {
            "id": "tomato_early_blight",
            "crop": "Tomato",
            "expected_disease": "Tomato Early Blight",
            "pathogen": "Alternaria solani",
            "image_url": "/api/v1/uploads/samples/tomato_early_blight.jpg",
            "description": "Characteristic concentric target-board lesions with yellow chlorotic rings on lower leaf lamina."
        },
        {
            "id": "corn_leaf_blight",
            "crop": "Corn",
            "expected_disease": "Corn Northern Leaf Blight",
            "pathogen": "Exserohilum turcicum",
            "image_url": "/api/v1/uploads/samples/corn_leaf_blight.jpg",
            "description": "Elongated cigar-shaped tan lesions extending parallel along maize leaf veins."
        },
        {
            "id": "apple_scab",
            "crop": "Apple",
            "expected_disease": "Apple Scab",
            "pathogen": "Venturia inaequalis",
            "image_url": "/api/v1/uploads/samples/apple_scab.jpg",
            "description": "Olive-brown velvety circular spots on upper leaf surfaces causing localized puckering."
        },
        {
            "id": "potato_early_blight",
            "crop": "Potato",
            "expected_disease": "Potato Early Blight",
            "pathogen": "Alternaria solani",
            "image_url": "/api/v1/uploads/samples/potato_early_blight.jpg",
            "description": "Concentric ring spots on older potato haulm foliage with chlorotic yellow boundaries."
        },
        {
            "id": "grape_black_rot",
            "crop": "Grape",
            "expected_disease": "Grape Black Rot",
            "pathogen": "Guignardia bidwellii",
            "image_url": "/api/v1/uploads/samples/grape_black_rot.jpg",
            "description": "Reddish-brown necrotic spots with tiny black pycnidia fungal fruiting bodies."
        },
        {
            "id": "pepper_bacterial_spot",
            "crop": "Pepper",
            "expected_disease": "Bell Pepper Bacterial Spot",
            "pathogen": "Xanthomonas euvesicatoria",
            "image_url": "/api/v1/uploads/samples/pepper_bacterial_spot.jpg",
            "description": "Small angular water-soaked dark blisters on pepper foliage with chlorotic halos."
        },
        {
            "id": "orange_citrus_greening",
            "crop": "Orange",
            "expected_disease": "Citrus Greening (Huanglongbing)",
            "pathogen": "Candidatus Liberibacter asiaticus",
            "image_url": "/api/v1/uploads/samples/orange_citrus_greening.jpg",
            "description": "Asymmetric blotchy mottle chlorosis crossing leaf veins and foliar vein corking."
        },
        {
            "id": "cherry_powdery_mildew",
            "crop": "Cherry",
            "expected_disease": "Cherry Powdery Mildew",
            "pathogen": "Podosphaera clandestina",
            "image_url": "/api/v1/uploads/samples/cherry_powdery_mildew.jpg",
            "description": "White talc-like powdery fungal mycelium spreading across foliage causing upward curling."
        },
        {
            "id": "strawberry_leaf_scorch",
            "crop": "Strawberry",
            "expected_disease": "Strawberry Leaf Scorch",
            "pathogen": "Diplocarpon earlianum",
            "image_url": "/api/v1/uploads/samples/strawberry_leaf_scorch.jpg",
            "description": "Numerous small dark-purple spots coalescing into scorched, burnt leaf margins."
        },
        {
            "id": "tomato_healthy",
            "crop": "Tomato",
            "expected_disease": "Tomato Healthy",
            "pathogen": "Healthy Tissue",
            "image_url": "/api/v1/uploads/samples/tomato_healthy.jpg",
            "description": "Crisp green foliar canopy without visible biotic lesions or nutritional chlorosis."
        },
        {
            "id": "corn_common_rust",
            "crop": "Corn",
            "expected_disease": "Corn Common Rust",
            "pathogen": "Puccinia sorghi",
            "image_url": "/api/v1/uploads/samples/corn_common_rust.jpg",
            "description": "Prominent cinnamon-brown pustules erupting across upper and lower maize leaf surfaces."
        },
        {
            "id": "apple_cedar_rust",
            "crop": "Apple",
            "expected_disease": "Apple Cedar Rust",
            "pathogen": "Gymnosporangium juniperi-virginianae",
            "image_url": "/api/v1/uploads/samples/apple_cedar_rust.jpg",
            "description": "Vivid orange-yellow foliar spots with minute raised black pycnia on upper apple leaf."
        }
    ]
    return samples

@router.get("/dataset-info")
def get_dataset_info():
    """
    Returns rich telemetry regarding the active Archive 2 default dataset.
    """
    stats_paths = [
        os.path.join(os.path.dirname(__file__), "../../../ml/datasets/processed/dataset_stats.json"),
        os.path.join(os.path.dirname(__file__), "../ml/classes.json")
    ]
    for sp in stats_paths:
        if os.path.exists(sp):
            try:
                with open(sp, "r", encoding="utf-8") as f:
                    data = json.load(f)
                return data
            except Exception:
                pass
                
    return {
        "dataset_name": "New Plant Diseases Dataset (Augmented) - Archive 2",
        "source": "archive (2).zip",
        "is_default": True,
        "total_classes": 38,
        "total_crops": 14,
        "total_train_images": 140590,
        "total_val_images": 35144,
        "total_dataset_images": 175734,
        "archive_size_gb": 2.70
    }
