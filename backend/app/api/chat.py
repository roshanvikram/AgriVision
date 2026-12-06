from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.database import get_db
from app.schemas.schemas import ChatRequest, ChatResponse
from app.rag.assistant import agrisense_assistant
from app.models.entities import AIConversation

router = APIRouter(prefix="/chat", tags=["AI Assistant"])

@router.post("", response_model=ChatResponse)
def chat_with_agrisense(request: ChatRequest, db: Session = Depends(get_db)):
    """
    AgriSense AI interactive assistant:
    Answers farmer inquiries regarding disease symptoms, causes, management,
    biological lifecycle, prevention, and the current scan diagnosis.
    Supports English, Tamil (ta), and Hindi (hi).
    """
    history_dicts = [{"role": h.role, "content": h.message} for h in (request.history or [])]
    
    result = agrisense_assistant.generate_response(
        db=db,
        user_message=request.message,
        scan_id=request.scan_id,
        language=request.language or "en",
        conversation_history=history_dicts,
        api_key=request.api_key
    )
    
    # Save conversation log to database
    try:
        user_log = AIConversation(
            scan_id=request.scan_id,
            role="user",
            message=request.message,
            language=request.language or "en"
        )
        ai_log = AIConversation(
            scan_id=request.scan_id,
            role="assistant",
            message=result["message"],
            language=request.language or "en"
        )
        db.add(user_log)
        db.add(ai_log)
        db.commit()
    except Exception as e:
        print(f"Log error: {e}")
        db.rollback()

    return ChatResponse(**result)
