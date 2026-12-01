from sqlalchemy.orm import Session
from models.expense import Expense
from datetime import date
from collections import defaultdict


def predict_next_month_expense(
    db: Session,
    user_id: int
):

    # Fetch user's expenses
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.date.asc())
        .all()
    )

    if not expenses:
        return {
            "message": "No expense data available for prediction."
        }

    # Group expenses month-wise
    monthly_expenses = defaultdict(float)

    for expense in expenses:

        month_key = (
            expense.date.year,
            expense.date.month
        )

        monthly_expenses[month_key] += expense.amount

    # Sort months chronologically
    sorted_months = sorted(monthly_expenses.items())

    # Require at least 3 months
    if len(sorted_months) < 3:
        return {
            "message": (
                "At least 3 months of expense history "
                "is required for prediction."
            ),
            "available_months": len(sorted_months)
        }

    # Prepare X and Y
    x_values = list(range(len(sorted_months)))

    y_values = [
        amount
        for month, amount in sorted_months
    ]

    n = len(x_values)

    # Linear Regression calculation
    x_mean = sum(x_values) / n
    y_mean = sum(y_values) / n

    numerator = sum(
        (x - x_mean) * (y - y_mean)
        for x, y in zip(x_values, y_values)
    )

    denominator = sum(
        (x - x_mean) ** 2
        for x in x_values
    )

    if denominator == 0:
        return {
            "message": "Unable to generate prediction."
        }

    slope = numerator / denominator

    intercept = y_mean - slope * x_mean

    # Predict next month
    next_x = n

    prediction = intercept + slope * next_x

    prediction = max(0, prediction)

    # Calculate next calendar month
    last_year, last_month = sorted_months[-1][0]

    if last_month == 12:
        next_year = last_year + 1
        next_month = 1
    else:
        next_year = last_year
        next_month = last_month + 1

    return {
        "algorithm": "Linear Regression",
        "historical_months": n,
        "predicted_month": (
            f"{next_year}-{next_month:02d}"
        ),
        "predicted_expense": round(prediction, 2),
        "currency": "INR"
    }