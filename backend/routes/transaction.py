from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from middleware.auth_middleware import get_current_user

from models.user import User
from models.income import Income
from models.expense import Expense
from models.bill import Bill

router = APIRouter()


@router.get("/transactions")
def get_transactions(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    incomes = db.query(Income).filter(
        Income.user_id == user.id
    ).all()

    expenses = db.query(Expense).filter(
        Expense.user_id == user.id
    ).all()

    bills = db.query(Bill).filter(
        Bill.user_id == user.id
    ).all()

    transactions = []

    for income in incomes:
        transactions.append({
            "id": income.id,
            "type": "Income",
            "title": income.title,
            "category": income.source,
            "amount": income.amount,
            "date": income.date
        })

    for expense in expenses:
        transactions.append({
            "id": expense.id,
            "type": "Expense",
            "title": expense.title,
            "category": expense.category,
            "amount": expense.amount,
            "date": expense.date
        })

    for bill in bills:
        transactions.append({
            "id": bill.id,
            "type": "Bill",
            "title": bill.title,
            "category": bill.category,
            "amount": bill.amount,
            "date": bill.due_date,
            "status": bill.status,
            "payment_method": bill.payment_method,
            "payment_date": bill.payment_date
        })

    transactions.sort(
        key=lambda x: x["date"],
        reverse=True
    )

    return transactions