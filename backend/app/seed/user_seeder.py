from sqlalchemy.orm import Session
from app.Database.config.database import SessionLocal
from app.Database.models.user_modal import User, UserRole
from passlib.context import CryptContext

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def seed_users():
    """Seed the database with initial users"""
    db = SessionLocal()
    
    try:
        # Check if users already exist
        existing_users = db.query(User).count()
        if existing_users > 0:
            print("Users already exist in the database. Skipping seeding.")
            return
        
        # Create admin user
        admin_user = User(
            email="ason.gautam12@gmail.com",
            hashed_password=pwd_context.hash("admin"),
            role=UserRole.SUPERADMIN
        )
        
        # Create regular user
        regular_user = User(
            email="hero@gmail.com",
            hashed_password=pwd_context.hash("password"),
            role=UserRole.USER
        )
        
        # Add users to database
        db.add(admin_user)
        db.add(regular_user)
        db.commit()
        
        print("Users seeded successfully!")
        print(f"Admin user: ason.gautam12@gmail.com (password: admin)")
        print(f"Regular user: hero@gmail.com (password: password)")
        
    except Exception as e:
        print(f"Error seeding users: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_users()
