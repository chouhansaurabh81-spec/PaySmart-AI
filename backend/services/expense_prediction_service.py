from sqlalchemy.orm import Session
from models.expense import Expense
from collections import defaultdict


def predict_next_month_expense(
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
            "message": "No expense data available for prediction.",
            "available_months": 0,
            "historical_expenses": []
        }

    monthly_expenses = defaultdict(float)

    for expense in expenses:
        month_key = (
            expense.date.year,
            expense.date.month
        )

        monthly_expenses[month_key] += float(expense.amount)

    first_year, first_month = min(monthly_expenses.keys())
    last_year, last_month = max(monthly_expenses.keys())

    all_months = []

    year = first_year
    month = first_month

    while (year, month) <= (last_year, last_month):

        all_months.append((year, month))

        if month == 12:
            year += 1
            month = 1
        else:
            month += 1

    historical_expenses = [
        {
            "month": f"{year}-{month:02d}",
            "expense": round(
                monthly_expenses.get((year, month), 0.0), 2
            )
        }
        for year, month in all_months
    ]

    n = len(all_months)

    if n < 3:
        return {
            "message": "At least 3 calendar months of expense history are required.",
            "available_months": n,
            "historical_expenses": historical_expenses
        }

    y_values = [
        monthly_expenses.get(month_key, 0.0)
        for month_key in all_months
    ]

    x_values = list(range(n))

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
            "message": "Unable to generate prediction.",
            "available_months": n,
            "historical_expenses": historical_expenses
        }

    slope = numerator / denominator
    intercept = y_mean - slope * x_mean

    prediction = intercept + slope * n
    prediction = max(0, prediction)

    if last_month == 12:
        next_year = last_year + 1
        next_month = 1
    else:
        next_year = last_year
        next_month = last_month + 1

    return {
        "algorithm": "Linear Regression",
        "historical_months": n,
        "predicted_month": f"{next_year}-{next_month:02d}",
        "predicted_expense": round(prediction, 2),
        "currency": "INR",
        "historical_expenses": historical_expenses
    }