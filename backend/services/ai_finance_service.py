from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date

from models.expense import Expense
from models.income import Income


def get_financial_summary(db: Session, user_id: int):

    today = date.today()
    start_date = today.replace(day=1)

    monthly_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(
            Income.user_id == user_id,
            Income.date >= start_date,
            Income.date <= today
        )
        .scalar()
    )

    monthly_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= today
        )
        .scalar()
    )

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

    if monthly_income > 0:

        savings_ratio = (
            (monthly_income - monthly_expense)
            / monthly_income
        ) * 100

        expense_ratio = (
            monthly_expense / monthly_income
        ) * 100

        savings_score = min(
            max(savings_ratio, 0) * 0.4,
            40
        )

        expense_score = max(
            0,
            40 - min(expense_ratio, 100) * 0.4
        )

        balance_score = 20 if balance > 0 else 0

        health_score = round(
            savings_score + expense_score + balance_score
        )

    else:
        savings_ratio = 0
        expense_ratio = 0
        health_score = 0

    if health_score >= 80:
        health_status = "Excellent"
    elif health_score >= 60:
        health_status = "Good"
    elif health_score >= 40:
        health_status = "Needs Improvement"
    else:
        health_status = "Poor"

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
        ),
        "financial_health": {
            "score": health_score,
            "status": health_status,
            "savings_ratio": round(savings_ratio, 2),
            "expense_ratio": round(expense_ratio, 2)
        }
    }