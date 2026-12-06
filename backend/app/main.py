import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.services.database import init_db
from app.services.sentinel_seed import seed_sentinel_data
from app.ml.sample_generator import generate_sample_leaves
from app.api import auth, predict, scans, chat, dashboard, crops, feedback, admin, demo, sentinel

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: ensure upload directory, init DB and generate demo samples
    print("[Bharat Sentinel] Initializing Database & Seed Knowledge...")
    init_db()
    seed_sentinel_data()
    samples_dir = os.path.join(settings.STORAGE_DIR, "samples")
    generate_sample_leaves(samples_dir)
    print(f"[Bharat Sentinel] Ready. Serving uploads from {settings.STORAGE_DIR}")
    yield
    print("[Bharat Sentinel] Shutting down.")

app = FastAPI(
    title="Bharat Sentinel — National Infrastructure Intelligence Grid API",
    version=settings.VERSION,
    description="AI-Powered National Infrastructure Intelligence, Multi-Agent Decision Support & Predictive Early Warning Grid API",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure uploads directory exists before mounting StaticFiles
os.makedirs(settings.STORAGE_DIR, exist_ok=True)
app.mount("/api/v1/uploads", StaticFiles(directory=settings.STORAGE_DIR), name="uploads")

# Include Routers
app.include_router(sentinel.router, prefix=settings.API_V1_STR)
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(predict.router, prefix=settings.API_V1_STR)
app.include_router(scans.router, prefix=settings.API_V1_STR)
app.include_router(chat.router, prefix=settings.API_V1_STR)
app.include_router(dashboard.router, prefix=settings.API_V1_STR)
app.include_router(crops.router, prefix=settings.API_V1_STR)
app.include_router(feedback.router, prefix=settings.API_V1_STR)
app.include_router(admin.router, prefix=settings.API_V1_STR)
app.include_router(demo.router, prefix=settings.API_V1_STR)

@app.get("/health")
@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT
    }

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # Sanitize errors to avoid leaking stack traces
    print(f"[Error] {request.method} {request.url}: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal error occurred in the AgriVision AI processing pipeline. Please check input parameters or try again."}
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=True)
