import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

# Comma-separated list in .env, e.g.:
# CORS_ORIGINS=http://localhost:5173,https://your-app.vercel.app
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS", "http://localhost:5173"
    ).split(",")
    if origin.strip()
]

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is not set — check your .env file")

if not SECRET_KEY:
    raise RuntimeError(
        "SECRET_KEY is not set — check your .env file. "
        "Generate one with: python -c \"import secrets; print(secrets.token_hex(32))\""
    )