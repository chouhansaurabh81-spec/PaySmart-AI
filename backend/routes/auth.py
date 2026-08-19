from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database.database import get_db
from app_dependencies import get_current_db_user
from models.user import User
from schemas.user_schema import RegisterUser, LoginUser, UpdateProfile, ChangePassword
from utils.password import hash_password, verify_password
from utils.jwt_handler import create_access_token

router = APIRouter()


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(user: RegisterUser, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists"
        )

    new_user = User(
        fullname=user.fullname,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User Registered Successfully"}


@router.post("/login")
def login(user: LoginUser, db: Session = Depends(get_db)):

    db_user = db.query(User).filter(User.email == user.email).first()

    # Same error for "no such user" and "wrong password" so we don't
    # reveal whether an email is registered (avoids account enumeration).
    invalid_credentials = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid email or password"
    )

    if not db_user:
        raise invalid_credentials

    if not verify_password(user.password, db_user.password):
        raise invalid_credentials

    token = create_access_token({"sub": db_user.email})

    return {
        "message": "Login Successful",
        "access_token": token,
        "token_type": "Bearer"
    }


@router.get("/profile")
def profile(user: User = Depends(get_current_db_user)):
    return {
        "fullname": user.fullname,
        "email": user.email
    }


@router.put("/profile")
def update_profile(
    profile: UpdateProfile,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_db_user),
):
    if profile.email != user.email:
        email_taken = db.query(User).filter(User.email == profile.email).first()
        if email_taken:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email already in use"
            )

    user.fullname = profile.fullname
    user.email = profile.email

    db.commit()
    db.refresh(user)

    return {
        "message": "Profile Updated Successfully",
        "user": {"fullname": user.fullname, "email": user.email}
    }


@router.put("/change-password")
def change_password(
    password_data: ChangePassword,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_db_user),
):
    if not verify_password(password_data.current_password, user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect"
        )

    if password_data.new_password != password_data.confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password and confirm password do not match"
        )

    user.password = hash_password(password_data.new_password)
    db.commit()

    return {"message": "Password changed successfully"}
