from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from models.bill import Bill
from models.user import User
from schemas.bill_schema import BillCreate, BillUpdate
from middleware.auth_middleware import get_current_user

from fastapi import HTTPException

from datetime import date

from sqlalchemy import func

from datetime import date, timedelta

router = APIRouter()


@router.post("/bill")
def add_bill(
    bill: BillCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    new_bill = Bill(
        title=bill.title,
        category=bill.category,
        amount=bill.amount,
        due_date=bill.due_date,
        notes=bill.notes,
        status="Pending",
        user_id=user.id
    )

    db.add(new_bill)
    db.commit()
    db.refresh(new_bill)

    return {
        "message": "Bill Added Successfully"
    }

@router.put("/bill/{bill_id}")
def update_bill(
    bill_id: int,
    updated_bill: BillUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    bill = db.query(Bill).filter(
        Bill.id == bill_id,
        Bill.user_id == user.id
    ).first()

    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    print(updated_bill)

    bill.title = updated_bill.title
    bill.category = updated_bill.category
    bill.amount = updated_bill.amount
    bill.due_date = updated_bill.due_date
    bill.notes = updated_bill.notes

    db.commit()
    db.refresh(bill)

    return {
        "message": "Bill Updated Successfully",
        "bill": bill
    }

@router.delete("/bill/{bill_id}")
def delete_bill(
    bill_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    bill = db.query(Bill).filter(
        Bill.id == bill_id,
        Bill.user_id == user.id
    ).first()

    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    db.delete(bill)
    db.commit()

    return {
        "message": "Bill Deleted Successfully"
    }

@router.patch("/bill/{bill_id}/pay")
def pay_bill(
    bill_id: int,
    payment_method: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    bill = db.query(Bill).filter(
        Bill.id == bill_id,
        Bill.user_id == user.id
    ).first()

    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    bill.status = "Paid"
    bill.payment_method = payment_method
    bill.payment_date = date.today()

    db.commit()
    db.refresh(bill)

    return {
        "message": "Bill Paid Successfully",
        "bill": bill
    }

@router.get("/bill")
def get_all_bills(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    bills = db.query(Bill).filter(
        Bill.user_id == user.id
    ).order_by(Bill.due_date).all()

    return bills


@router.get("/bill/stats")
def bill_statistics(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    total_bills = db.query(Bill).filter(
        Bill.user_id == user.id
    ).count()

    paid_bills = db.query(Bill).filter(
        Bill.user_id == user.id,
        Bill.status == "Paid"
    ).count()

    pending_bills = db.query(Bill).filter(
        Bill.user_id == user.id,
        Bill.status == "Pending"
    ).count()

    total_amount = db.query(
        func.sum(Bill.amount)
    ).filter(
        Bill.user_id == user.id
    ).scalar() or 0

    pending_amount = db.query(
        func.sum(Bill.amount)
    ).filter(
        Bill.user_id == user.id,
        Bill.status == "Pending"
    ).scalar() or 0

    return {
        "total_bills": total_bills,
        "paid_bills": paid_bills,
        "pending_bills": pending_bills,
        "total_amount": total_amount,
        "pending_amount": pending_amount
    }

@router.get("/bill/upcoming")
def upcoming_bills(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    today = date.today()
    next_week = today + timedelta(days=7)

    bills = db.query(Bill).filter(
        Bill.user_id == user.id,
        Bill.status == "Pending",
        Bill.due_date >= today,
        Bill.due_date <= next_week
    ).order_by(Bill.due_date).all()

    return bills

@router.get("/bill/payment-history")
def payment_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    payments = db.query(Bill).filter(
        Bill.user_id == user.id,
        Bill.status == "Paid"
    ).order_by(
        Bill.payment_date.desc()
    ).all()

    return payments