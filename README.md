# Personal Finance API · FastAPI + PostgreSQL + JWT

Aplicación web para la gestión de finanzas personales. Permite registrar usuarios, administrar ingresos y gastos, consultar un resumen financiero y visualizar información mediante gráficos y estadísticas.

El backend está desarrollado con FastAPI y PostgreSQL, utiliza SQLAlchemy para la gestión de datos y autenticación JWT para proteger el acceso. El frontend está construido con HTML, CSS y JavaScript.

> Proyecto de portafolio enfocado en el desarrollo backend, modelado de bases de datos, autenticación, desarrollo frontend y análisis de información financiera.

## Arquitectura

```mermaid
flowchart LR
    A[Frontend: HTML, CSS y JS] --> B[FastAPI: API REST]
    B --> C[Routers]
    B --> D[Security: JWT]
    C --> E[SQLAlchemy ORM]
    E --> F[(PostgreSQL)]
```

## Tecnologías

- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic y Uvicorn.
- **Base de datos:** PostgreSQL y pgAdmin.
- **Autenticación:** JWT, python-jose y passlib.
- **Frontend:** HTML, CSS, JavaScript y Bootstrap 5.
- **Visualización:** Chart.js.
- **Herramientas:** Git y GitHub.

## Estructura del repositorio

```text
personal-finance/
│
├── app/
│   ├── frontend/
│   │   ├── components/
│   │   ├── css/
│   │   ├── js/
│   │   ├── dashboard.html
│   │   ├── finances.html
│   │   ├── index.html
│   │   ├── register.html
│   │   └── verify.html
│   │
│   ├── routers/
│   │   ├── expenses.py
│   │   ├── categories.py
│   │   ├── incomes.py
│   │   ├── summary.py
│   │   └── users.py
│   │
│   ├── __init__.py
│   ├── config.py
│   ├── email.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── security.py
│
├── tests/
├── requirements.txt
├── .gitignore
└── README.md
```

## Modelo de datos

Las entidades principales gestionadas con SQLAlchemy son:

- **Usuario:** credenciales y datos de acceso.
- **Ingreso:** movimientos económicos asociados a un usuario.
- **Gasto:** movimientos económicos asociados a un usuario.

Cada usuario puede consultar y administrar únicamente sus propios movimientos financieros.

## Módulos de la API

| Módulo | Archivo | Funcionalidad |
|---|---|---|
| Usuarios | `routers/users.py` | Registro, inicio de sesión y consulta de usuarios |
| Ingresos | `routers/incomes.py` | Crear, consultar, actualizar y eliminar ingresos |
| Gastos | `routers/expenses.py` | Crear, consultar, actualizar y eliminar gastos |
| Resumen | `routers/summary.py` | Consulta resumida de movimientos financieros |

La documentación interactiva de los endpoints está disponible mediante Swagger UI en `/docs`.

## Funcionalidades de la aplicación

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Protección de rutas y datos por usuario.
- Registro, consulta, edición y eliminación de ingresos y gastos.
- Dashboard con resumen de ingresos, gastos y balance.
- Visualización de información mediante gráficos.
- Búsqueda y filtrado de movimientos financieros.
- Componentes reutilizables de navegación.

## Decisiones de diseño

- **Estructura modular:** routers separados por recurso para facilitar el mantenimiento y la ampliación de la API.
- **Separación de modelos y esquemas:** SQLAlchemy gestiona la persistencia y Pydantic valida los datos de entrada y salida.
- **ORM:** SQLAlchemy abstrae las consultas a la base de datos.
- **Variables de entorno:** las credenciales y configuraciones sensibles se mantienen fuera del código fuente.
- **Separación frontend/backend:** la interfaz web consume los endpoints de la API REST.

## Cómo ejecutar el proyecto

Requisitos: Python 3.10+ y PostgreSQL. Crea la base de datos `finanzas` y un archivo `.env` en la raíz con `DATABASE_URL=postgresql://usuario:clave@localhost:5432/finanzas` y `SECRET_KEY=un_texto_largo_y_aleatorio`.

```bash
python -m venv venv
venv\Scripts\activate        # Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Abre `http://127.0.0.1:8000` (aplicación) o `/docs` (Swagger). Las variables se configuran en `.env`. Sin SMTP, el código de verificación aparece en la consola.

Pruebas: `pip install pytest` y `python -m pytest`.

## Funciones implementadas

Registro con verificación y reenvío de código, JWT, CRUD de ingresos y gastos, categorías personalizadas, dashboard, análisis y consejos basados en reglas, configuración de perfil y contraseña, pruebas y CI.

## Mejoras futuras

- Recomendaciones y predicción de gastos con inteligencia artificial.
- Recuperación de contraseña, presupuestos y exportación a CSV.
- Migraciones con Alembic y despliegue en la nube.

## Autora

**Verónica Aguilar** · Estudiante de Ingeniería de Sistemas · [GitHub](https://github.com/veroagulr)