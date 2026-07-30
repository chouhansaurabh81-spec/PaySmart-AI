from pydantic import BaseModel


class SavingsGoalCreate(BaseModel):
    goal_name: str
    target_amount: float


class SavingsGoalUpdate(BaseModel):
    saved_amount: float