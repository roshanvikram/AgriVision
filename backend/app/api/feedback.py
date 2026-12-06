from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.services.database import get_db
from app.models.entities import Feedback
from app.schemas.schemas import FeedbackCreate, FeedbackResponse

router = APIRouter(prefix="/feedback", tags=["Model Feedback Loop"])

@router.post("", response_model=FeedbackResponse)
def submit_feedback(fb_in: FeedbackCreate, db: Session = Depends(get_db)):
    fb = Feedback(
        scan_id=fb_in.scan_id,
        is_useful=fb_in.is_useful,
        feedback_category=fb_in.feedback_category,
        notes=fb_in.notes
    )
    db.add(fb)
    db.commit()
    db.refresh(fb)
    return fb

@router.get("", response_model=List[FeedbackResponse])
def get_feedbacks(db: Session = Depends(get_db)):
    return db.query(Feedback).order_by(desc(Feedback.created_at)).limit(50).all()
