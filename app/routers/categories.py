from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Category, User
from app.schemas import CategoryCreate
from app.security import get_current_user

router = APIRouter(prefix="/categories", tags=["Categories"])

DEFAULTS = {
    "expense": ["Alimentación", "Transporte", "Entretenimiento", "Educación", "Salud", "Servicios", "Compras", "Otros"],
    "income": ["Sueldo", "Trabajo independiente", "Negocio", "Beca", "Regalo", "Otros"],
}

@router.get("")
def list_categories(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    result = [{"id": None, "name": n, "kind": k} for k, names in DEFAULTS.items() for n in names]
    own = db.query(Category).filter(Category.user_id == user.id).order_by(Category.name).all()
    return result + [{"id": c.id, "name": c.name, "kind": c.kind} for c in own]

@router.post("", status_code=201)
def create_category(data: CategoryCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    name = data.name.strip()
    existing = list_categories(db, user)
    if not name or any(c["kind"] == data.kind and c["name"].lower() == name.lower() for c in existing):
        raise HTTPException(409, "La categoría ya existe o no es válida")
    category = Category(name=name, kind=data.kind, user_id=user.id)
    db.add(category)
    db.commit()
    return {"id": category.id, "name": name, "kind": data.kind}

@router.delete("/{category_id}")
def delete_category(category_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    category = db.query(Category).filter(Category.id == category_id, Category.user_id == user.id).first()
    if category is None:
        raise HTTPException(404, "Categoría no encontrada")
    db.delete(category)
    db.commit()
    return {"message": "Categoría eliminada"}
