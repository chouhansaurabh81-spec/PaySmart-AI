from sqlalchemy import func
from models.income import Income
from models.expense import Expense
from models.bill import Bill


MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
]


def get_dashboard_data(db, user):
    """
    Returns complete dashboard data.
    """

    # ===============================
    # Total Income
    # ===============================

    total_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(Income.user_id == user.id)
        .scalar()
    )

    # ===============================
    # Normal Expenses
    # ===============================

    normal_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(Expense.user_id == user.id)
        .scalar()
    )

    # ===============================
    # Bill Statistics
    # ===============================

    bill_count = (
        db.query(Bill)
        .filter(Bill.user_id == user.id)
        .count()
    )

    paid_bills = (
        db.query(Bill)
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Paid",
        )
        .count()
    )

    pending_bills = (
        db.query(Bill)
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Pending",
        )
        .count()
    )

    # ===============================
    # Paid Bill Amount
    # ===============================

    paid_bill_amount = (
        db.query(func.coalesce(func.sum(Bill.amount), 0))
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Paid",
        )
        .scalar()
    )

    # ===============================
    # Pending Bill Amount
    # ===============================

    pending_amount = (
        db.query(func.coalesce(func.sum(Bill.amount), 0))
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Pending",
        )
        .scalar()
    )

    # ===============================
    # Total Expense & Balance
    # ===============================

    total_expense = normal_expense + paid_bill_amount

    balance = total_income - total_expense

    # ===============================
    # Income / Expense Counts
    # ===============================

    income_count = (
        db.query(Income)
        .filter(Income.user_id == user.id)
        .count()
    )

    expense_count = (
        db.query(Expense)
        .filter(Expense.user_id == user.id)
        .count()
    )

    total_transactions = (
        income_count
        + expense_count
        + bill_count
    )

    # ===============================
    # Recent Income
    # ===============================

    recent_income = (
        db.query(Income)
        .filter(Income.user_id == user.id)
        .order_by(Income.date.desc())
        .limit(5)
        .all()
    )

    # ===============================
    # Recent Expense
    # ===============================

    recent_expense = (
        db.query(Expense)
        .filter(Expense.user_id == user.id)
        .order_by(Expense.date.desc())
        .limit(5)
        .all()
    )

    # ===============================
    # Upcoming Bills
    # ===============================

    upcoming_bills = (
        db.query(Bill)
        .filter(
            Bill.user_id == user.id,
            Bill.status == "Pending",
        )
        .order_by(Bill.due_date.asc())
        .limit(5)
        .all()
    )

    # ===============================
    # Monthly Income
    # ===============================

    income_monthly = (
        db.query(
            func.extract("month", Income.date),
            func.sum(Income.amount),
        )
        .filter(Income.user_id == user.id)
        .group_by(func.extract("month", Income.date))
        .all()
    )

    # ===============================
    # Monthly Expense
    # ===============================

    expense_monthly = (
        db.query(
            func.extract("month", Expense.date),
            func.sum(Expense.amount),
        )
        .filter(Expense.user_id == user.id)
        .group_by(func.extract("month", Expense.date))
        .all()
    )

    paid_bill_monthly = (
        db.query(
            func.extract("month", Bill.payment_date),
            func.sum(Bill.amount),
        )
        .filter(
        Bill.user_id == user.id,
        Bill.status == "Paid",
        )
        .group_by(func.extract("month", Bill.payment_date))
        .all()
    )

    income_dict = {
        int(month): float(amount)
        for month, amount in income_monthly
    }

    expense_dict = {
        int(month): float(amount)
        for month, amount in expense_monthly
    }

    paid_bill_dict = {
        int(month): float(amount)
        for month, amount in paid_bill_monthly
    }

    monthly_chart = []

    for month in range(1, 13):
        monthly_chart.append({
            "month": MONTHS[month - 1],
            "income": income_dict.get(month, 0),
            "expense": (expense_dict.get(month, 0)+ paid_bill_dict.get(month, 0)
            ),
        })

    # ===============================
    # Expense Category
    # ===============================

    expense_category = (
        db.query(
            Expense.category,
            func.sum(Expense.amount),
        )
        .filter(Expense.user_id == user.id)
        .group_by(Expense.category)
        .all()
    )

    paid_bill_category = (
        db.query(
            Bill.category,
            func.sum(Bill.amount),
        )
        .filter(
        Bill.user_id == user.id,
        Bill.status == "Paid",
        )
        .group_by(Bill.category)
        .all()
    )

    category_totals = {}

    for category, amount in expense_category:
        category_totals[category] = float(amount)

    for category, amount in paid_bill_category:
        category_totals[category] = (category_totals.get(category, 0)+ float(amount))

    expense_chart = [
        {
            "name": category,
            "value": float(amount),
        }
        for category, amount in category_totals.items()
    ]

    # ===============================
    # Response
    # ===============================

    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "balance": balance,

        "income_count": income_count,
        "expense_count": expense_count,

        "bill_count": bill_count,
        "paid_bills": paid_bills,
        "pending_bills": pending_bills,
        "pending_amount": pending_amount,

        "total_transactions": total_transactions,

        "recent_income": recent_income,
        "recent_expense": recent_expense,

        "upcoming_bills": upcoming_bills,

        "monthly_chart": monthly_chart,
        "expense_category": expense_chart,
    }