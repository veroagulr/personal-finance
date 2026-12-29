import os, secrets
from dotenv import load_dotenv

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError("Falta DATABASE_URL: crea el archivo .env a partir de .env.example")
# Sin SECRET_KEY se genera una temporal: las sesiones se cierran al reiniciar.
SECRET_KEY = os.getenv("SECRET_KEY") or secrets.token_hex(32)
