from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database.database import get_db
from middleware.auth_middleware import get_current_user
from models.user import User

from schemas.ai_schema import ChatRequest

from services.ai_finance_service import get_financial_summary
from services.ai_chat_service import process_financial_question
from services.expense_prediction_service import (predict_next_month_expense)
from services.anomaly_detection_service import (detect_expense_anomalies)
from services.budget_recommendation_service import (generate_budget_recommendations)


router = APIRouter()


# Financial Summary API
@router.get("/ai/financial-summary")
def financial_summary(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    summary = get_financial_summary(
        db=db,
        user_id=user.id
    )

    return {
        "message": "Financial analysis generated successfully",
        "data": summary
    }


# AI Chat API
@router.post("/ai/chat")
def ai_chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    answer = process_financial_question(
        message=request.message,
        db=db,
        user_id=user.id
    )

    return {
        "question": request.message,
        "answer": answer
    }

@router.get("/ai/predict-expense")
def predict_expense(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    prediction = predict_next_month_expense(
        db=db,
        user_id=user.id
    )

    return {
        "message": "Expense prediction generated",
        "data": prediction
    }

@router.get("/ai/detect-anomalies")
def detect_anomalies(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    result = detect_expense_anomalies(
        db=db,
        user_id=user.id
    )

    return {
        "message": "Expense anomaly analysis completed",
        "data": result
    }

@router.get("/ai/budget-recommendations")
def budget_recommendations(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    result = generate_budget_recommendations(
        db=db,
        user_id=user.id
    )

    return {
        "message": "Budget recommendations generated",
        "data": result
    }