from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer
from typing import Optional
from app.models.schemas import UserLogin, UserCreate, Token, UserOut
from app.core.security import verify_password, get_password_hash, create_access_token, decode_access_token
from app.db.database import get_collection
from datetime import datetime, timezone
import uuid

router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login", auto_error=False)

def get_current_user(token: Optional[str] = Depends(oauth2_scheme)) -> Optional[dict]:
    if not token:
        return None
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")
    users_col = get_collection("users")
    user = users_col.find_one({"email": payload.get("sub")})
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user

@router.post("/login", response_model=Token)
def login(creds: UserLogin):
    users_col = get_collection("users")
    user = users_col.find_one({"email": creds.email})
    if not user or not verify_password(creds.password, user.get("password_hash", "")):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    
    token = create_access_token(subject=user["email"], role=user.get("role", "citizen_student"))
    user_out = UserOut(
        user_id=user["user_id"],
        name=user["name"],
        email=user["email"],
        role=user.get("role", "citizen_student"),
        department_id=user.get("department_id"),
        created_at=user.get("created_at", "")
    )
    return Token(access_token=token, token_type="bearer", user=user_out)

@router.post("/register", response_model=Token)
def register(user_in: UserCreate):
    users_col = get_collection("users")
    existing = users_col.find_one({"email": user_in.email})
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
        
    user_id = f"usr_{uuid.uuid4().hex[:8]}"
    new_user = {
        "user_id": user_id,
        "name": user_in.name,
        "email": user_in.email,
        "password_hash": get_password_hash(user_in.password),
        "role": user_in.role.value,
        "department_id": user_in.department_id,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    users_col.insert_one(new_user)
    token = create_access_token(subject=new_user["email"], role=new_user["role"])
    user_out = UserOut(
        user_id=user_id,
        name=new_user["name"],
        email=new_user["email"],
        role=new_user["role"],
        department_id=new_user.get("department_id"),
        created_at=new_user["created_at"]
    )
    return Token(access_token=token, token_type="bearer", user=user_out)

@router.get("/me", response_model=UserOut)
def get_me(current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    return UserOut(
        user_id=current_user["user_id"],
        name=current_user["name"],
        email=current_user["email"],
        role=current_user.get("role", "citizen_student"),
        department_id=current_user.get("department_id"),
        created_at=current_user.get("created_at", "")
    )
