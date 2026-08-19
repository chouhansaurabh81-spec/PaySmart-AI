from pydantic import BaseModel, EmailStr, Field


class RegisterUser(BaseModel):
    fullname: str = Field(min_length=1, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

class LoginUser(BaseModel):
    email: EmailStr
    password: str

class UpdateProfile(BaseModel):
    fullname: str = Field(min_length=1, max_length=100)
    email: EmailStr

class ChangePassword(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8, max_length=128)
    confirm_password: str