# AgriVision AI — Intelligent Plant Disease Detection, Diagnosis & Crop Health Intelligence Platform

[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.13-3776AB?logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-16.3%20Turbopack-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![OpenCV](https://img.shields.io/badge/OpenCV-Computer%20Vision-5C3EE8?logo=opencv&logoColor=white)](https://opencv.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Government-Grade Digital Agriculture Portal & Precision AI Agronomic Advisory Platform**  
> *"See plant health before it becomes a crop loss."*

---

## 🌾 1. Overview & Problem Statement

Crop disease outbreaks cause billions of dollars in harvest losses annually worldwide. Smallholder farmers, farm managers, and agricultural extension workers often rely on visual inspection or rare agronomist visits. Misidentifying early symptoms leads to either **costly crop failure** or **hazardous chemical overuse**.

**AgriVision AI** bridges this gap by delivering an end-to-end computer vision and agricultural intelligence ecosystem:
1. **Real-Time Computer Vision Quality Check**: Detects blur, improper exposure, and verifies foliar composition before inference.
2. **Transfer Learning Foliar Diagnosis**: Classifies plant health across 26 distinct pathological and healthy classes using edge-optimized convolutional backbones (MobileNetV2 / EfficientNet).
3. **Calibrated Confidence Awareness**: Categorizes predictions into *High* (>85%), *Moderate* (60-85%), and *Low* (<60%) tiers, explicitly warning farmers when an image requires re-capture or expert inspection.
4. **Explainable AI (Grad-CAM)**: Visualizes convolutional neural network feature activations as heatmaps and blended overlays, explaining *why* the AI made the diagnosis.
5. **Computer-Vision Severity Estimation**: Measures approximate affected foliar area percentage and segments lesion contours into *Healthy*, *Early*, *Moderate*, and *Severe* risk tiers.
6. **AgriSense AI Assistant**: A grounded conversational plant pathology agent supporting multi-turn dialogue with retrieved knowledge citations across **English, Tamil (தமிழ்), and Hindi (हिन्दी)**.
7. **Farm & Field Management**: Plot registries, epidemiological alert feeds, and scan histories.
8. **Human-in-the-Loop Feedback & Admin Telemetry**: Captures field validations, tracks per-class F1 benchmarks, and continuously monitors diagnostic accuracy.

---

## 🏗️ 2. Architectural Pipeline

```text
               ┌────────────────────────────────────────────────────────┐
               │              Farmer / Agricultural User                │
               │        (Drag & Drop / File Picker / Live Camera)       │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │       Stage 1: Pre-Flight CV Quality Assessment        │
               │  • Variance of Laplacian (Blur Detection)              │
               │  • HSV Luminance & Histogram (Exposure Analysis)       │
               │  • Foliage / Leaf Presence Ratio (>15% boundary mask)  │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │    Stage 2: Deep Convolutional Feature Extraction      │
               │  • MobileNetV2 / EfficientNet Backbone                 │
               │  • Temperature-Scaled Softmax Calibration              │
               │  • Top-3 Pathology Probability Distribution            │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │    Stage 3: Foliar Severity & Lesion Segmentation      │
               │  • HSV/Lab Chromatic Abnormality Thresholding          │
               │  • Necrotic Lesion vs Healthy Lamina Pixel Ratio       │
               │  • Risk Tiering: Healthy (0%), Early, Moderate, Severe │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │           Stage 4: Explainable AI (Grad-CAM)           │
               │  • Gradient-Weighted Convolutional Feature Saliency    │
               │  • JET Colormap Heatmap & Blended Alpha Overlay        │
               │  • Natural Language Evidence Bullets                   │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │       Stage 5: Grounded RAG Knowledge Retrieval        │
               │  • FAO & University Extension Compendiums              │
               │  • Symptoms, Cultural Prevention, Bio-Control, Labels  │
               │  • Multilingual Synthesis (EN, Tamil தமிழ், Hindi हिन्दी)│
               └──────────────────────────┬─────────────────────────────┘
                                          │
                                          ▼
               ┌────────────────────────────────────────────────────────┐
               │      Interactive Diagnostic Report & AgriSense AI      │
               │  (Visual Comparison, PDF Export, Plot History, Alerts) │
               └────────────────────────────────────────────────────────┘
```

---

## 💻 3. Technology Stack

### Frontend
- **Framework**: Next.js 16 (Turbopack, App Router)
- **UI Architecture**: React 19, TypeScript
- **Styling**: Tailwind CSS v4, Agricultural Intelligence design system (Forest green, earth amber, natural neutrals)
- **Data Visualization**: Recharts (Weekly trends, pathology distribution donuts, severity bars)
- **Icons**: Lucide Icons
- **Internationalization**: Custom multilingual engine supporting English, Tamil (தமிழ்), Hindi (हिन्दी)

### Backend
- **Framework**: Python 3.11 / 3.13, FastAPI, Uvicorn
- **Validation**: Pydantic v2, Pydantic-Settings
- **ORM & Database**: SQLAlchemy 2.0 (SQLite local zero-setup with full PostgreSQL compatibility)
- **Computer Vision**: OpenCV (cv2), Pillow, NumPy
- **Machine Learning**: PyTorch 2.8, Scikit-Learn
- **Reporting**: ReportLab PDF Generation

---

## 🗂️ 4. Project Directory Structure

```text
AgriVision AI/
├── backend/
│   ├── app/
│   │   ├── api/             # FastAPI Route Controllers
│   │   │   ├── auth.py      # Authentication & Token Verification
│   │   │   ├── predict.py   # Multi-stage ML Prediction & Diagnostics
│   │   │   ├── scans.py     # Scan History, Filtering, & Deletion
│   │   │   ├── chat.py      # AgriSense AI Conversational Endpoint
│   │   │   ├── dashboard.py # Epidemiological Metrics & Charts
│   │   │   ├── crops.py     # Plot Registry, Fields, & Smart Alerts
│   │   │   ├── feedback.py  # Human-in-the-Loop Feedback Loop
│   │   │   ├── admin.py     # Model Benchmarks & Admin Telemetry
│   │   │   └── demo.py      # Calibrated Demonstration Samples
│   │   ├── core/            # Configuration & JWT Security
│   │   ├── ml/              # Computer Vision & Inference Engines
│   │   │   ├── quality_checker.py    # Blur & Exposure Evaluator
│   │   │   ├── disease_classifier.py # Neural Classifier & Calibration
│   │   │   ├── severity_estimator.py # Lesion Area Segmentation
│   │   │   ├── gradcam.py            # Grad-CAM Heatmap Generator
│   │   │   └── sample_generator.py   # High-Res Test Leaf Generator
│   │   ├── models/          # SQLAlchemy Entities (User, Scan, Crop, etc.)
│   │   ├── rag/             # Grounded Agronomic Knowledge & Seed Data
│   │   │   ├── assistant.py # Multilingual AgriSense Assistant
│   │   │   └── seed_data.py # Curated Pathological Compendium
│   │   ├── schemas/         # Pydantic Request/Response DTOs
│   │   ├── services/        # Database Session & Initialization
│   │   └── main.py          # FastAPI Application Entrypoint
│   ├── tests/               # Automated Unit and Integration Tests
│   └── requirements.txt     # Python Dependencies
├── frontend/
│   ├── src/
│   │   ├── app/             # Next.js App Router (Layout & Home Page)
│   │   ├── components/      # UI Components
│   │   │   ├── Navbar.tsx            # Global Header & Language Switcher
│   │   │   ├── LandingHero.tsx       # Value Proposition & Preview Card
│   │   │   ├── Scanner.tsx           # Drag & Drop, Camera & Progress
│   │   │   ├── DiagnosticReport.tsx  # Heatmaps, Severity, Management
│   │   │   ├── DashboardView.tsx     # Epidemiological Trends & Stats
│   │   │   ├── HistoryView.tsx       # Filterable Scan Records Grid
│   │   │   ├── CropFieldsView.tsx    # Plot Registry & Alert Feed
│   │   │   ├── AgriSenseChatView.tsx # Grounded AI Assistant Drawer
│   │   │   └── AdminView.tsx         # Benchmarks & Feedback Logs
│   │   ├── lib/             # API Client & i18n Dictionary
│   │   └── types/           # TypeScript Data Definitions
│   └── package.json
├── ml/
│   ├── training/            # Dataset Loader, Augmentations, & Training Loop
│   └── evaluation/          # Held-Out Validation & Classification Report
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
└── README.md
```

---

## ⚡ 5. Quickstart Guide (Running Locally)

### Prerequisites
- **Python**: 3.10+ (Python 3.11 or 3.13)
- **Node.js**: v18+ (Node 22 LTS recommended)
- **npm**: 9+

---

### Step 1: Start the Backend (FastAPI)

```bash
# Navigate to the backend directory
cd backend

# (Optional) Create and activate a virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Launch FastAPI server
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

The backend will automatically:
- Initialize the SQLite database `agrivision.db`
- Seed the agronomic pathology database
- Generate high-resolution calibrated test leaf samples in `uploads/samples`
- Serve the API documentation at `http://localhost:8000/docs`

---

### Step 2: Start the Frontend (Next.js)

Open a second terminal window:

```bash
# Navigate to the frontend directory
cd frontend

# Install npm packages
npm install

# Start development server
npm run dev -- -p 3000
```

Open **`http://localhost:3000`** in your browser.

---

## 🧪 6. Testing Suite

Run the automated ML and API verification tests:

```bash
cd backend
python -c "import sys; sys.path.insert(0, '.'); import tests.test_ml as tml; tml.test_quality_checker_blur_and_exposure(); tml.test_disease_classifier_output(); tml.test_severity_estimator(); tml.test_gradcam_explanation(); print('>>> ML TESTS PASSED! <<<'); import tests.test_api as tapi; tapi.test_health_endpoint(); tapi.test_demo_samples_endpoint(); tapi.test_predict_demo_sample(); tapi.test_dashboard_endpoint(); tapi.test_agrisense_chat(); tapi.test_management_crops(); print('>>> API INTEGRATION TESTS PASSED! <<<')"
```

To run model benchmark evaluation:

```bash
python ml/evaluation/evaluate.py
```

---

## 🐳 7. Docker Deployment

Deploy the entire full-stack platform using Docker Compose:

```bash
cd docker
docker-compose up --build -d
```

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **API Docs**: `http://localhost:8000/docs`

---

## 🌿 8. Presentation Demo Mode

AgriVision AI features an **Instant Test Sample Engine** designed for judges, agronomists, and demonstration audiences:
1. Click **`⚡ Try Sample Scans`** in the top navigation bar or scanner footer.
2. Choose from curated pathological test cases:
   - **Tomato Early Blight** (*Alternaria solani* concentric rings with chlorotic halos)
   - **Tomato Healthy** (Uniform foliar chlorophyll)
   - **Corn Northern Leaf Blight** (*Exserohilum turcicum* necrotic streaks)
   - **Apple Scab** (*Venturia inaequalis* olive-brown circular velvety lesions)
   - **Grape Black Rot** (*Guignardia bidwellii* reddish-brown spots with pycnidia)
   - **Bell Pepper Bacterial Spot** (*Xanthomonas* angular water-soaked blisters)
3. Experience the full 6-step diagnostic progression, Grad-CAM heatmap inspection, severity gauge, and grounded AgriSense assistant dialogue without uploading a file.

---

## 🛡️ 9. Responsible AI & Agronomic Disclaimers

> **Important Regulatory Notice**:  
> AgriVision AI is designed as a **digital decision-support intelligence tool** for farmers and agronomists. It does not replace laboratory fungal/bacterial culturing, DNA sequencing, or official field agronomist certifications.  
> 
> When administering chemical crop protection, **always follow statutory product label instructions, pre-harvest intervals (PHI), protective gear requirements, and local agricultural extension regulations**.

---

## 📄 10. License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details. Built for global sustainable precision agriculture.
