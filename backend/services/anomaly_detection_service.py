from sqlalchemy.orm import Session
from models.expense import Expense
from collections import defaultdict
import statistics


def detect_expense_anomalies(
    db: Session,
    user_id: int
):

    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.date.desc())
        .all()
    )

    if len(expenses) < 4:
        return {
            "message": "At least 4 expense transactions are required."
        }

    category_expenses = defaultdict(list)

    for expense in expenses:

        category_expenses[expense.category].append({
            "id": expense.id,
            "amount": float(expense.amount),
            "date": str(expense.date),
            "category": expense.category
        })

    anomalies = []

    for category, transactions in category_expenses.items():

        amounts = [
            item["amount"] for item in transactions
        ]

        if len(amounts) < 4:
            continue

        median = statistics.median(amounts)

        deviations = [
            abs(amount - median)
            for amount in amounts
        ]

        mad = statistics.median(deviations)

        for transaction in transactions:

            amount = transaction["amount"]

            if mad > 0:
                anomaly_score = (
                    0.6745 * (amount - median)
                ) / mad

                is_anomaly = anomaly_score > 3.5

            else:
                anomaly_score = None
                is_anomaly = (
                    median > 0 and amount >= median * 3.5
                )

            if is_anomaly:

                anomalies.append({
                    "expense_id": transaction["id"],
                    "category": category,
                    "amount": amount,
                    "date": transaction["date"],
                    "median_category_expense": round(median, 2),
                    "anomaly_score": (
                        round(anomaly_score, 2)
                        if anomaly_score is not None
                        else None
                    ),
                    "detection_method": "Median and MAD",
                    "message": (
                        f"Unusually high {category} expense detected!"
                    )
                })

    return {
        "total_transactions_analyzed": len(expenses),
        "anomalies_found": len(anomalies),
        "anomalies": anomalies
    }