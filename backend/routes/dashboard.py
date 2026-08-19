from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from app_dependencies import get_current_db_user
from models.user import User
from services.dashboard_service import get_dashboard_data

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/")
def dashboard(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_db_user),
):
    return get_dashboard_data(db=db, user=user)
