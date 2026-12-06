from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "AgriVision AI"

def test_demo_samples_endpoint():
    response = client.get("/api/v1/demo/samples")
    assert response.status_code == 200
    samples = response.json()
    assert len(samples) >= 6
    assert any(s["id"] == "tomato_early_blight" for s in samples)

def test_predict_demo_sample():
    response = client.post("/api/v1/predict", data={"sample_id": "tomato_early_blight"})
    assert response.status_code == 200
    data = response.json()
    assert data["crop"] == "Tomato"
    assert "Early Blight" in data["disease"]
    assert "quality" in data
    assert "severity" in data
    assert "explainability" in data
    assert len(data["top_predictions"]) == 3

def test_dashboard_endpoint():
    response = client.get("/api/v1/dashboard")
    assert response.status_code == 200
    data = response.json()
    assert "total_scans" in data
    assert "scans_trend" in data
    assert "disease_distribution" in data

def test_agrisense_chat():
    response = client.post("/api/v1/chat", json={
        "message": "What is the recommended treatment for early blight?",
        "language": "en"
    })
    assert response.status_code == 200
    data = response.json()
    assert "message" in data
    assert "sources" in data
    assert "disclaimer" in data

def test_management_crops():
    response = client.get("/api/v1/management/crops")
    assert response.status_code == 200
    crops = response.json()
    assert len(crops) >= 1

def test_archive2_dataset_info_endpoint():
    response = client.get("/api/v1/demo/dataset-info")
    assert response.status_code == 200
    data = response.json()
    assert data["total_classes"] == 38
    assert "Archive 2" in data.get("dataset_name", "") or data.get("is_default", False)
    assert data["total_train_images"] >= 140000

def test_predict_multiple_archive2_crops():
    for sample in ["apple_scab", "corn_leaf_blight", "grape_black_rot"]:
        response = client.post("/api/v1/predict", data={"sample_id": sample})
        assert response.status_code == 200
        data = response.json()
        assert data["confidence"] > 0.5
        assert len(data["top_predictions"]) == 3
        assert "quality" in data
        assert "severity" in data
        assert "explainability" in data
