from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date

from models.expense import Expense
from models.income import Income


def get_financial_summary(db: Session, user_id: int):

    today = date.today()

    # Current month start date
    start_date = today.replace(day=1)

    # Monthly Income
    monthly_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(
            Income.user_id == user_id,
            Income.date >= start_date,
            Income.date <= today
        )
        .scalar()
    )

    # Monthly Expense
    monthly_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= today
        )
        .scalar()
    )

    # Total Balance
    total_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(Income.user_id == user_id)
        .scalar()
    )

    total_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(Expense.user_id == user_id)
        .scalar()
    )

    balance = total_income - total_expense

    # Highest Spending Category
    top_category = (
        db.query(
            Expense.category,
            func.sum(Expense.amount).label("total")
        )
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= today
        )
        .group_by(Expense.category)
        .order_by(func.sum(Expense.amount).desc())
        .first()
    )

    return {
        "monthly_income": float(monthly_income),
        "monthly_expense": float(monthly_expense),
        "total_balance": float(balance),
        "top_spending_category": (
            {
                "category": top_category.category,
                "amount": float(top_category.total)
            }
            if top_category else None
        )
    }