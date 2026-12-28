# Personal Finance API · FastAPI + PostgreSQL + JWT

Aplicación web para la gestión de finanzas personales. Permite registrar usuarios, administrar ingresos y gastos, consultar un resumen financiero y visualizar información mediante gráficos y estadísticas.

El backend está desarrollado con FastAPI y PostgreSQL, utiliza SQLAlchemy para la gestión de datos y autenticación JWT para proteger el acceso. El frontend está construido con HTML, CSS y JavaScript.

> **Estado: en desarrollo.** Proyecto de portafolio enfocado en el desarrollo backend, modelado de bases de datos, autenticación, desarrollo frontend y análisis de información financiera.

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
│   │   ├── incomes.py
│   │   ├── summary.py
│   │   └── users.py
│   │
│   ├── __init__.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── security.py
│
├── venv/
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

### Requisitos

- Python 3.10 o superior.
- PostgreSQL.
- Visual Studio Code.
- Extensión Live Server para ejecutar el frontend.

### 1. Clonar el repositorio

```bash
git clone https://github.com/veroagulr/personal-finance.git
cd personal-finance
```

### 2. Crear y activar el entorno virtual

```bash
python -m venv venv
```

En Windows:

```powershell
.\venv\Scripts\Activate
```

### 3. Instalar dependencias

Desde la raíz del proyecto:

```bash
pip install -r requirements.txt
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` dentro de `app/` o en la ubicación que utilice actualmente la configuración del backend:

```env
DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/personal_finance
SECRET_KEY=una_clave_larga_y_aleatoria
```

El archivo `.env` debe permanecer en `.gitignore` para evitar publicar credenciales.

### 5. Iniciar el backend

Desde la raíz del proyecto:

```bash
uvicorn app.main:app --reload
```

La API estará disponible en:

- API: `http://127.0.0.1:8000`
- Swagger UI: `http://127.0.0.1:8000/docs`

### 6. Iniciar el frontend

Abrir la carpeta `app/frontend/` en Visual Studio Code y ejecutar `index.html` con Live Server.

## Estado del proyecto y próximas mejoras

### Implementado

- [x] Registro de usuarios y autenticación JWT.
- [x] Gestión de ingresos y gastos.
- [x] Operaciones CRUD de movimientos financieros.
- [x] Resumen financiero.
- [x] Dashboard con gráficos.
- [x] Búsqueda y filtros de movimientos.
- [x] Interfaz web con componentes reutilizables.
- [x] Documentación automática con Swagger UI.

### Pendiente de desarrollo y mejora

- [ ] Módulo de gestión de categorías.
- [ ] Análisis financiero y estadísticas avanzadas.
- [ ] Configuración y preferencias del usuario.
- [ ] Pruebas automatizadas.
- [ ] Reforzar la seguridad y gestión de sesiones.
- [ ] Despliegue en la nube.

### Mejoras futuras

- Integración con una API de inteligencia artificial para generar recomendaciones financieras.
- Análisis inteligente de patrones de consumo.
- Predicción de gastos e ingresos.
- Detección de tendencias financieras.

## Autora

**Verónica Aguilar** · Estudiante de Ingeniería de Sistemas · [GitHub](https://github.com/veroagulr) · [LinkedIn](https://linkedin.com/in/tu-perfil)