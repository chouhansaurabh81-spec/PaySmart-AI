from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from middleware.auth_middleware import get_current_user

from models.user import User
from services.dashboard_service import get_dashboard_data

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/")
def dashboard(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    # JWT se email nikalo
    db_user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not db_user:
        return {"message": "User not found"}

    return get_dashboard_data(
        db=db,
        user=db_user
    )