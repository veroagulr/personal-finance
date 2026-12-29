import os
os.environ["DATABASE_URL"] = "sqlite:///./test.db"

from fastapi.testclient import TestClient
from app.database import Base, engine, SessionLocal
from app.main import app
from app.models import User

client = TestClient(app)
USER = {"username": "demo", "email": "demo@gmail.com", "password": "Segura123!"}

def setup_function():
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)

def login(user=USER):
    client.post("/users", json=user)
    with SessionLocal() as db:
        code = db.query(User).filter(User.email == user["email"]).first().verification_code
    client.post("/users/verify", json={"email": user["email"], "code": code})
    token = client.post("/users/login", json=user).json()["access_token"]
    return {"Authorization": f"Bearer {token}"}

def test_unverified_cannot_login_and_no_duplicates():
    client.post("/users", json=USER)
    assert client.post("/users/login", json=USER).status_code == 403
    assert client.post("/users", json=USER).status_code == 409

def test_crud_summary_and_isolation():
    a = login()
    b = login({**USER, "username": "otro", "email": "otro@gmail.com"})
    item = {"description": "Almuerzo", "amount": 15.5, "category": "Alimentación", "date": "2026-12-01"}
    created = client.post("/expenses", json=item, headers=a).json()
    url = f"/expenses/{created['id']}"
    assert client.get("/financial-summary", headers=a).json()["total_expense"] == 15.5
    assert client.get(url, headers=b).status_code == 404
    assert client.put(url, json={**item, "amount": 20}, headers=a).json()["amount"] == 20
    assert client.delete(url, headers=a).status_code == 200

def test_categories_and_password():
    h = login()
    new = {"name": "Mascotas", "kind": "expense"}
    assert client.post("/categories", json=new, headers=h).status_code == 201
    assert client.post("/categories", json=new, headers=h).status_code == 409
    change = {"current_password": USER["password"], "new_password": "Otra1234!"}
    assert client.put("/users/me/password", json=change, headers=h).status_code == 200
