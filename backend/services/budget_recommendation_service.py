from sqlalchemy.orm import Session
from sqlalchemy import func
from collections import defaultdict
from datetime import date

from models.expense import Expense


def generate_budget_recommendations(
    db: Session,
    user_id: int
):
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .all()
    )

    if not expenses:
        return {
            "message": "No expense history available.",
            "recommendations": []
        }

    # Category-wise monthly expenses
    monthly_category_expenses = defaultdict(
        lambda: defaultdict(float)
    )

    for expense in expenses:
        month_key = (
            expense.date.year,
            expense.date.month
        )

        category = expense.category

        monthly_category_expenses[category][
            month_key
        ] += float(expense.amount)

    recommendations = []

    for category, monthly_data in monthly_category_expenses.items():

        monthly_amounts = list(monthly_data.values())

        if len(monthly_amounts) < 2:
            continue

        average_expense = (
            sum(monthly_amounts) / len(monthly_amounts)
        )

        suggested_budget = average_expense * 1.10

        recommendations.append({
            "category": category,
            "average_monthly_expense": round(
                average_expense, 2
            ),
            "suggested_budget": round(
                suggested_budget, 2
            ),
            "message": (
                f"Your suggested {category} budget "
                f"is ₹{round(suggested_budget, 2)}"
            )
        })

    return {
        "categories_analyzed": len(recommendations),
        "recommendations": recommendations
    }