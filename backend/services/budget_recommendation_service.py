from sqlalchemy.orm import Session
from models.expense import Expense
from collections import defaultdict
from datetime import date


def generate_budget_recommendations(
    db: Session,
    user_id: int
):

    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.date.asc())
        .all()
    )

    if not expenses:
        return {
            "message": "No expense history available.",
            "recommendations": []
        }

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

    today = date.today()

    current_month = (
        today.year,
        today.month
    )

    last_six_months = []

    year = current_month[0]
    month = current_month[1]

    for _ in range(6):

        last_six_months.append((year, month))

        if month == 1:
            year -= 1
            month = 12
        else:
            month -= 1

    last_six_months.reverse()

    recommendations = []

    for category, monthly_data in monthly_category_expenses.items():

        monthly_amounts = [
            monthly_data.get(month_key, 0.0)
            for month_key in last_six_months
        ]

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
            "analysis_period_months": 6,
            "message": (
                f"Your suggested {category} budget "
                f"is ₹{round(suggested_budget, 2)}"
            )
        })

    recommendations.sort(
        key=lambda item: item["suggested_budget"],
        reverse=True
    )

    return {
        "categories_analyzed": len(recommendations),
        "analysis_period": "Last 6 calendar months",
        "recommendations": recommendations
    }