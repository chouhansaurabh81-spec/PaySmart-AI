from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date

from models.expense import Expense
from models.income import Income

from services.ai_finance_service import get_financial_summary
from services.budget_recommendation_service import generate_budget_recommendations


def get_month_dates(previous=False):

    today = date.today()

    if previous:

        first_day = today.replace(day=1)

        last_month_end = date.fromordinal(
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
        db.query(
            func.coalesce(func.sum(Expense.amount), 0)
        )
        .filter(
            Expense.user_id == user_id,
            Expense.date >= start_date,
            Expense.date <= end_date
        )
        .scalar()
    )


def get_income(db, user_id, start_date, end_date):

    return (
        db.query(
            func.coalesce(func.sum(Income.amount), 0)
        )
        .filter(
            Income.user_id == user_id,
            Income.date >= start_date,
            Income.date <= end_date
        )
        .scalar()
    )


def get_category_analysis(
    db,
    user_id,
    start_date,
    end_date
):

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
        .order_by(
            func.sum(Expense.amount).desc()
        )
        .all()
    )

    return [
        {
            "category": category,
            "amount": float(total)
        }
        for category, total in categories
    ]


def process_financial_question(
    message,
    db: Session,
    user_id: int
):

    question = message.lower().strip()

    previous_keywords = [
        "last month",
        "previous month",
        "pichle mahine",
        "pichhle mahine",
        "pichle month",
        "pichhla mahina"
    ]

    comparison_keywords = [
        "compare",
        "comparison",
        "difference",
        "compare karo",
        "tulna"
    ]

    is_previous = any(
        word in question
        for word in previous_keywords
    )

    start_date, end_date = get_month_dates(
        is_previous
    )

    monthly_income = float(
        get_income(
            db, user_id, start_date, end_date
        )
    )

    monthly_expense = float(
        get_expense(
            db, user_id, start_date, end_date
        )
    )

    categories = get_category_analysis(
        db,
        user_id,
        start_date,
        end_date
    )

    month_name = start_date.strftime("%B")

    category_keywords = [
        "category",
        "categories",
        "where do i spend",
        "spend the most",
        "highest spending",
        "most spending",
        "sabse jyada",
        "sabse zyada",
        "kis category",
        "kahan kharch",
        "zyada kharch"
    ]

    if any(
        word in question
        for word in category_keywords
    ):

        if not categories:

            return "No expenses found for this month."

        highest = categories[0]

        result = (
            f"Your highest spending category "
            f"in {month_name} is "
            f"{highest['category']}.\n\n"
            f"Total: ₹{highest['amount']:,.2f}\n\n"
            f"Category-wise breakdown:\n"
        )

        for item in categories:

            result += (
                f"\n{item['category']}: "
                f"₹{item['amount']:,.2f}"
            )

        return result

    if any(
        word in question
        for word in comparison_keywords
    ):

        current_start, current_end = get_month_dates(
            previous=False
        )

        previous_start, previous_end = get_month_dates(
            previous=True
        )

        current_expense = float(
            get_expense(
                db,
                user_id,
                current_start,
                current_end
            )
        )

        previous_expense = float(
            get_expense(
                db,
                user_id,
                previous_start,
                previous_end
            )
        )

        difference = current_expense - previous_expense

        if difference > 0:
            status = "Your expenses have increased."

        elif difference < 0:
            status = "Your expenses have decreased."

        else:
            status = "Your expenses are unchanged."

        return (
            f"Monthly Expense Comparison\n\n"
            f"Current Month: ₹{current_expense:,.2f}\n"
            f"Previous Month: ₹{previous_expense:,.2f}\n"
            f"Difference: ₹{abs(difference):,.2f}\n\n"
            f"{status}"
        )

    budget_keywords = [
        "budget",
        "budgets",
        "budget recommendation",
        "budget recommendations",
        "suggested budget",
        "recommended budget",
        "budget suggest",
        "budget banao",
        "budget batao"
    ]

    if any(
        word in question
        for word in budget_keywords
    ):

        result = generate_budget_recommendations(
            db=db,
            user_id=user_id
        )

        recommendations = result.get(
            "recommendations", []
        )

        if not recommendations:

            return result.get(
                "message",
                "No budget recommendations available."
            )

        response = (
            "Your Smart Budget Recommendations:\n\n"
        )

        for index, item in enumerate(recommendations, 1):

            response += (
                f"{index}. {item['category']}\n"
                f"Average Monthly Expense: "
                f"₹{item['average_monthly_expense']:,.2f}\n"
                f"Suggested Budget: "
                f"₹{item['suggested_budget']:,.2f}\n\n"
            )

        return response

    health_keywords = [
        "financial health score",
        "health score",
        "financial health",
        "my health score",
        "meri financial health",
        "mera health score"
    ]

    if any(
        word in question
        for word in health_keywords
    ):

        result = get_financial_summary(
            db=db,
            user_id=user_id
        )

        health = result["financial_health"]

        return (
            "Your Financial Health Report:\n\n"
            f"Health Score: {health['score']}/100\n"
            f"Status: {health['status']}\n"
            f"Monthly Income: "
            f"₹{result['monthly_income']:,.2f}\n"
            f"Monthly Expenses: "
            f"₹{result['monthly_expense']:,.2f}\n"
            f"Savings Ratio: "
            f"{health['savings_ratio']}%\n"
            f"Expense Ratio: "
            f"{health['expense_ratio']}%\n"
        )

    expense_keywords = [
        "expense",
        "expenses",
        "spent",
        "total spending",
        "how much did i spend",
        "kharcha",
        "kharch",
        "kitna kharch",
        "kitne paise kharch"
    ]

    if any(
        word in question
        for word in expense_keywords
    ):

        return (
            f"Your total expense in "
            f"{month_name} is "
            f"₹{monthly_expense:,.2f}."
        )

    income_keywords = [
        "income",
        "earn",
        "earning",
        "salary",
        "kamai",
        "aamdani",
        "kitni income"
    ]

    if any(
        word in question
        for word in income_keywords
    ):

        return (
            f"Your total income in "
            f"{month_name} is "
            f"₹{monthly_income:,.2f}."
        )

    savings_keywords = [
        "save",
        "saving",
        "savings",
        "bachat",
        "bacha sakta",
        "bachane",
        "kitna bacha"
    ]

    if any(
        word in question
        for word in savings_keywords
    ):

        if monthly_income <= 0:

            return (
                "I need your income records to "
                "provide a savings suggestion."
            )

        balance = monthly_income - monthly_expense

        if balance <= 0:

            return (
                "Your expenses are equal to or "
                "higher than your income.\n"
                "Try reducing non-essential expenses."
            )

        suggested_saving = monthly_income * 0.20

        return (
            f"Income: ₹{monthly_income:,.2f}\n"
            f"Expenses: ₹{monthly_expense:,.2f}\n"
            f"Remaining Balance: ₹{balance:,.2f}\n\n"
            f"Suggested Savings Target: "
            f"₹{suggested_saving:,.2f}\n"
            f"This is a general 20% budgeting suggestion."
        )

    insight_keywords = [
        "suggestion",
        "suggestions",
        "insights",
        "improve my finances",
        "improve my financial",
        "financial advice",
        "analyze my spending",
        "how can i improve",
        "kya karu",
        "salah do"
    ]

    if any(
        word in question
        for word in insight_keywords
    ):

        insights = []

        if monthly_income <= 0:

            insights.append(
                "Add your income records to get better financial insights."
            )

        else:

            balance = monthly_income - monthly_expense

            expense_ratio = (
                monthly_expense / monthly_income
            ) * 100

            savings_ratio = (
                balance / monthly_income
            ) * 100

            if expense_ratio >= 90:

                insights.append(
                    "Your expenses are very high compared to your income. "
                    "Try reducing non-essential spending."
                )

            elif expense_ratio >= 70:

                insights.append(
                    "A large portion of your income is being spent. "
                    "Try to control discretionary expenses."
                )

            else:

                insights.append(
                    "Your current expense-to-income ratio looks manageable."
                )

            if balance <= 0:

                insights.append(
                    "Your expenses are equal to or higher than your income. "
                    "Create a spending limit."
                )

            elif savings_ratio < 20:

                insights.append(
                    "Your savings are below the suggested 20% target. "
                    "Try increasing your monthly savings gradually."
                )

            else:

                insights.append(
                    "You are maintaining a good savings ratio. "
                    "Continue building your savings."
                )

        if categories:

            highest = categories[0]

            insights.append(
                f"Your highest spending category is "
                f"{highest['category']} "
                f"(₹{highest['amount']:,.2f}). "
                f"Review this category for possible savings."
            )

        if not insights:

            insights.append(
                "Add more financial transactions to receive personalized insights."
            )

        result = "Your Personalized Financial Insights:\n\n"

        for index, insight in enumerate(insights, 1):

            result += f"{index}. {insight}\n\n"

        return result

    summary_keywords = [
        "summary",
        "financial report",
        "hisab",
        "poora report",
        "total details",
        "overview",
        "financial status"
    ]

    if any(
        word in question
        for word in summary_keywords
    ):

        balance = monthly_income - monthly_expense

        return (
            f"Financial Summary - {month_name}\n\n"
            f"Income: ₹{monthly_income:,.2f}\n"
            f"Expenses: ₹{monthly_expense:,.2f}\n"
            f"Remaining Balance: ₹{balance:,.2f}"
        )

    return (
        "Hello! I can help you analyze your finances.\n\n"
        "Try asking:\n\n"
        "1. How much did I spend this month?\n"
        "2. What is my total income?\n"
        "3. Which category do I spend the most on?\n"
        "4. Compare my expenses with last month.\n"
        "5. How much can I save?\n"
        "6. Give me my financial summary.\n"
        "7. Give me personalized financial insights.\n"
        "8. Give me budget recommendations.\n"
        "9. What is my financial health score?\n\n"
        "You can also ask questions in Hindi."
    )