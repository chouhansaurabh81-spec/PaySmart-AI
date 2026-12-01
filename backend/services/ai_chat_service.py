from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date
import calendar

from models.expense import Expense
from models.income import Income


def get_month_dates(previous=False):

    today = date.today()

    if previous:
        first_day = today.replace(day=1)

        last_month_end = first_day.fromordinal(
            first_day.toordinal() - 1
        )

        start_date = last_month_end.replace(day=1)
        end_date = last_month_end

    else:
        start_date = today.replace(day=1)
        end_date = today

    return start_date, end_date


def get_expense(db, user_id, start_date, end_date):

    return (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= end_date
        )
        .scalar()
    )


def get_income(db, user_id, start_date, end_date):

    return (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(
            Income.user_id == user_id,
            Income.date >= start_date,
            Income.date <= end_date
        )
        .scalar()
    )


def get_category_analysis(db, user_id, start_date, end_date):

    categories = (
        db.query(
            Expense.category,
            func.sum(Expense.amount).label("total")
        )
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= end_date
        )
        .group_by(Expense.category)
        .order_by(func.sum(Expense.amount).desc())
        .all()
    )

    return [
        {
            "category": category,
            "amount": float(total)
        }
        for category, total in categories
    ]


def process_financial_question(message, db: Session, user_id: int):

    question = message.lower().strip()

    # Hindi + English keyword recognition
    previous_keywords = [
        "last month", "previous month",
        "pichle mahine", "pichhle mahine",
        "pichle month", "pichhla mahina"
    ]

    is_previous = any(
        word in question for word in previous_keywords
    )

    start_date, end_date = get_month_dates(is_previous)

    monthly_income = get_income(
        db, user_id, start_date, end_date
    )

    monthly_expense = get_expense(
        db, user_id, start_date, end_date
    )

    categories = get_category_analysis(
        db, user_id, start_date, end_date
    )

    month_name = start_date.strftime("%B")

    # 1. Expense Analysis
    expense_keywords = [
        "expense", "spend", "spent",
        "kharcha", "kharch", "kitna kharch"
    ]

    if any(word in question for word in expense_keywords):

        return (
            f"Your total expense in {month_name} is "
            f"₹{float(monthly_expense):,.2f}."
        )

    # 2. Income Analysis
    income_keywords = [
        "income", "earn", "earning",
        "salary", "kamai", "aamdani"
    ]

    if any(word in question for word in income_keywords):

        return (
            f"Your total income in {month_name} is "
            f"₹{float(monthly_income):,.2f}."
        )

    # 3. Category Analysis
    category_keywords = [
        "category", "categories",
        "where", "kis category",
        "sabse jyada", "most spending"
    ]

    if any(word in question for word in category_keywords):

        if not categories:
            return "No expenses found for this month."

        result = f"Your category-wise expenses for {month_name}:\n"

        for item in categories:
            result += (
                f"\n{item['category']}: "
                f"₹{item['amount']:,.2f}"
            )

        return result

    # 4. Savings Recommendations
    savings_keywords = [
        "save", "saving", "savings",
        "bachat", "bacha sakta", "bachane"
    ]

    if any(word in question for word in savings_keywords):

        if monthly_income <= 0:
            return (
                "I need your income records to provide "
                "a meaningful savings suggestion."
            )

        balance = monthly_income - monthly_expense

        if balance <= 0:
            return (
                "Your expenses are equal to or higher than "
                "your income. Try reducing non-essential "
                "expenses first."
            )

        suggested_saving = monthly_income * 0.20

        return (
            f"Your income this month is "
            f"₹{float(monthly_income):,.2f}.\n"
            f"Your expenses are "
            f"₹{float(monthly_expense):,.2f}.\n"
            f"Your remaining recorded balance is "
            f"₹{float(balance):,.2f}.\n\n"
            f"Suggested savings target: "
            f"₹{float(suggested_saving):,.2f} "
            f"(20% of your income).\n"
            f"This is a general budgeting suggestion."
        )

    # 5. Financial Summary
    summary_keywords = [
        "summary", "financial report",
        "hisab", "poora report",
        "total details", "overview"
    ]

    if any(word in question for word in summary_keywords):

        balance = monthly_income - monthly_expense

        return (
            f"Financial Summary - {month_name}\n\n"
            f"Income: ₹{float(monthly_income):,.2f}\n"
            f"Expenses: ₹{float(monthly_expense):,.2f}\n"
            f"Remaining Balance: ₹{float(balance):,.2f}"
        )

    return (
        "I can help you with:\n"
        "1. Monthly income\n"
        "2. Monthly expenses\n"
        "3. Previous month analysis\n"
        "4. Category-wise spending\n"
        "5. Savings suggestions\n\n"
        "You can also ask these questions in Hindi."
    )