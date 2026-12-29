import os, smtplib
from email.message import EmailMessage

def send_code(email: str, code: str):
    """Envía el código por SMTP; sin SMTP_HOST lo muestra en consola (desarrollo)."""
    if not os.getenv("SMTP_HOST"):
        print(f"Codigo de verificacion para {email}: {code}")
        return
    msg = EmailMessage()
    msg["Subject"], msg["From"], msg["To"] = "Código de verificación", os.getenv("SMTP_USER"), email
    msg.set_content(f"Tu código es {code}. Vence en 10 minutos.")
    with smtplib.SMTP(os.getenv("SMTP_HOST"), int(os.getenv("SMTP_PORT", "587"))) as server:
        server.starttls()
        server.login(os.getenv("SMTP_USER"), os.getenv("SMTP_PASSWORD"))
        server.send_message(msg)
