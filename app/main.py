from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import RedirectResponse
from pathlib import Path

from app.database import engine, Base
from app.routers import expenses, incomes,summary, users, categories

app = FastAPI(title = "API de Finanzas Personales")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(expenses.router)
app.include_router(incomes.router)
app.include_router(summary.router)
app.include_router(users.router)
app.include_router(categories.router)
app.mount("/app", StaticFiles(directory=Path(__file__).parent / "frontend", html=True), name="frontend")

@app.get("/", include_in_schema=False)
def root():
    return RedirectResponse("/app/index.html")

@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }

