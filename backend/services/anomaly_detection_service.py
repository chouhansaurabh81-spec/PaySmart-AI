from sqlalchemy.orm import Session
from models.expense import Expense
from collections import defaultdict
import statistics


def detect_expense_anomalies(
    db: Session,
    user_id: int
):

    # Step 1: Fetch user's expenses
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

    # Step 2: Group expenses by category
    category_expenses = defaultdict(list)

    for expense in expenses:

        category_expenses[expense.category].append({
            "id": expense.id,
            "amount": float(expense.amount),
            "date": str(expense.date),
            "category": expense.category
        })

    anomalies = []

    # Step 3: Analyze each category
    for category, transactions in category_expenses.items():

        amounts = [
            item["amount"] for item in transactions
        ]

        # Need at least 3 records in a category
        if len(amounts) < 3:
            continue

        mean = statistics.mean(amounts)
        std_dev = statistics.stdev(amounts)

        if std_dev == 0:
            continue

        # Step 4: Calculate Z-score
        for transaction in transactions:

            z_score = (
                transaction["amount"] - mean
            ) / std_dev

            # Threshold = 2
            if z_score > 2:

                anomalies.append({
                    "expense_id": transaction["id"],
                    "category": category,
                    "amount": transaction["amount"],
                    "date": transaction["date"],
                    "average_category_expense": round(mean, 2),
                    "z_score": round(z_score, 2),
                    "message": (
                        f"Unusually high {category} expense detected!"
                    )
                })

    return {
        "total_transactions_analyzed": len(expenses),
        "anomalies_found": len(anomalies),
        "anomalies": anomalies
    }