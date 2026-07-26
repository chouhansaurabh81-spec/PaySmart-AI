from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from database.database import Base
from pydantic import BaseModel
from datetime import date
from typing import Optional

class Bill(Base):
    __tablename__ = "bills"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    category = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(String, default="Pending")
    payment_method = Column(String, nullable=True)
    payment_date = Column(Date, nullable=True)
    notes = Column(String, nullable=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    user = relationship("User")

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