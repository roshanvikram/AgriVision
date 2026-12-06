from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.services.database import get_db
from app.models.entities import Farm, Field, Crop, Alert, User
from app.schemas.schemas import FarmCreate, FarmResponse, FieldCreate, FieldResponse, CropCreate, CropResponse, AlertResponse
from app.api.auth import get_current_user

router = APIRouter(prefix="/management", tags=["Crop & Farm Management"])

@router.get("/farms", response_model=List[FarmResponse])
def get_farms(db: Session = Depends(get_db)):
    farms = db.query(Farm).all()
    if not farms:
        # Provide default farm for out-of-the-box experience
        default_farm = Farm(user_id=1, name="Sunrise Valley Agro Farm", location="Block B, Green Valley", total_area_acres=12.5)
        db.add(default_farm)
        db.commit()
        db.refresh(default_farm)
        farms = [default_farm]
    return farms

@router.post("/farms", response_model=FarmResponse)
def create_farm(farm_in: FarmCreate, db: Session = Depends(get_db)):
    farm = Farm(user_id=1, name=farm_in.name, location=farm_in.location, total_area_acres=farm_in.total_area_acres or 1.0)
    db.add(farm)
    db.commit()
    db.refresh(farm)
    return farm

@router.get("/crops", response_model=List[CropResponse])
def get_crops(db: Session = Depends(get_db)):
    crops = db.query(Crop).all()
    if not crops:
        # Seed initial demo crops
        c1 = Crop(user_id=1, name="Tomato Field A", variety="Roma Heirloom", health_status="Healthy", notes="Drip irrigation, flowering stage")
        c2 = Crop(user_id=1, name="Potato Field B", variety="Kennebec", health_status="Warning", notes="Monitored for early blight signs")
        c3 = Crop(user_id=1, name="Corn Plot C", variety="Sweet Corn Pioneer", health_status="Healthy", notes="VT growth stage")
        db.add_all([c1, c2, c3])
        db.commit()
        crops = [c1, c2, c3]
    return crops

@router.post("/crops", response_model=CropResponse)
def create_crop(crop_in: CropCreate, db: Session = Depends(get_db)):
    crop = Crop(
        user_id=1,
        name=crop_in.name,
        variety=crop_in.variety,
        notes=crop_in.notes,
        health_status="Healthy"
    )
    db.add(crop)
    db.commit()
    db.refresh(crop)
    return crop

@router.get("/alerts", response_model=List[AlertResponse])
def get_alerts(db: Session = Depends(get_db)):
    alerts = db.query(Alert).order_by(desc(Alert.created_at)).all()
    if not alerts:
        a1 = Alert(user_id=1, title="Early Blight Advisory", message="Humidity has exceeded 85% for 48 hours. Inspect lower tomato foliage.", alert_type="warning", is_read=False)
        a2 = Alert(user_id=1, title="Crop Health Optimal", message="Corn Field Plot C reports 0 active lesion scans this week.", alert_type="success", is_read=True)
        db.add_all([a1, a2])
        db.commit()
        alerts = [a1, a2]
    return alerts
