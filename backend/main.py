from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import CORS_ORIGINS
from database.database import Base, engine
from routes.analytics import router as analytics_router
from routes.auth import router as auth_router
from routes.bill import router as bill_router
from routes.dashboard import router as dashboard_router
from routes.expense import router as expense_router
from routes.income import router as income_router
from routes.transaction import router as transaction_router
from routes.ai_assistant import router as ai_assistant_router

app = FastAPI(title="PaySmart AI Backend")

Base.metadata.create_all(bind=engine)

app.include_router(auth_router)
app.include_router(expense_router)
app.include_router(income_router)
app.include_router(dashboard_router)
app.include_router(analytics_router)
app.include_router(bill_router)
app.include_router(transaction_router)
app.include_router(ai_assistant_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Welcome to PaySmart AI Backend 🚀"}