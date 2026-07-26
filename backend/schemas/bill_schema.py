from pydantic import BaseModel
from datetime import date
from typing import Optional


class BillCreate(BaseModel):
    title: str
    category: str
    amount: float
    due_date: date
    notes: Optional[str] = None


class BillUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    amount: Optional[float] = None
    due_date: Optional[date] = None
    status: Optional[str] = None
    payment_method: Optional[str] = None
    payment_date: Optional[date] = None
    notes: Optional[str] = None


class BillResponse(BaseModel):
    id: int
    title: str
    category: str
    amount: float
    due_date: date
    status: str
    payment_method: Optional[str] = None
    payment_date: Optional[date] = None
    notes: Optional[str] = None
    user_id: int

    class Config:
        from_attributes = True