from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.Database.config.database import engine, get_db
from app.Database.models.user_modal import Base, User
from app.schema.user_schema import UserCreate, UserResponse, UserListResponse, UserLogin
from passlib.context import CryptContext

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app = FastAPI()

@app.get("/")
async def root():
    return {"Ason"}

@app.get("/api/v1/hello")
def root():
    return {"message": "Hello, World!"}

@app.get("/health")
def healh():
    return {"The System health is Perfetct"}

@app.get("/api/v1/test")
def test():
    return {"message": "How are you"}

@app.get("/api/v1/users", response_model=list[UserListResponse])
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return users

@app.post("/api/v1/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash the password
    hashed_password = pwd_context.hash(user.password)
    
    # Create new user
    db_user = User(
        email=user.email,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/api/v1/login")
def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_credentials.email).first()
    if not user or not pwd_context.verify(user_credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    return {"message": "Login successful", "user_id": user.id, "role": user.role.value}
