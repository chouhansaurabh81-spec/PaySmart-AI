from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date, timedelta

from database.database import get_db
from middleware.auth_middleware import get_current_user

from models.user import User
from models.income import Income
from models.expense import Expense
from models.bill import Bill

router = APIRouter()


def get_logged_in_user(db: Session, current_user):
    return db.query(User).filter(
        User.email == current_user["sub"]
    ).first()


@router.get("/dashboard")
def dashboard(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user = get_logged_in_user(db, current_user)

    # Income
    incomes = (
        db.query(Income)
        .filter(Income.user_id == user.id)
        .order_by(Income.date.desc())
        .all()
    )

    # Expense
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user.id)
        .order_by(Expense.date.desc())
        .all()
    )

    # Bills
    bills = (
        db.query(Bill)
        .filter(Bill.user_id == user.id)
        .order_by(Bill.due_date.desc())
        .all()
    )

    total_income = sum(i.amount for i in incomes)
    total_expense = sum(e.amount for e in expenses)

    today = date.today()
    next_week = today + timedelta(days=7)

    paid_bills = len(
        [bill for bill in bills if bill.status == "Paid"]
    )

    pending_bills = len(
        [bill for bill in bills if bill.status == "Pending"]
    )

    upcoming_bills = (
        db.query(Bill)
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Pending",
            Bill.due_date >= today,
            Bill.due_date <= next_week,
        )
        .order_by(Bill.due_date.asc())
        .all()
    )

    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "balance": total_income - total_expense,

        "income_count": len(incomes),
        "expense_count": len(expenses),
        "bill_count": len(bills),

        "paid_bills": paid_bills,
        "pending_bills": pending_bills,

        "total_transactions": (
            len(incomes)
            + len(expenses)
            + len(bills)
        ),

        "recent_income": incomes[:5],
        "recent_expense": expenses[:5],

        "upcoming_bills": upcoming_bills,
    }