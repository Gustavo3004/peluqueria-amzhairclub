# The Amazing Hair Club – Gestión de Inventario

Proyecto para el curso **Soluciones Web y Aplicaciones Distribuidas**
("Implementación de un Sistema Web para la Gestión de Inventario en una
Peluquería"). Incluye **frontend (Angular) + backend real (Spring Boot +
MySQL + JWT)**, siguiendo el patrón de los ejemplos del profesor.

## Dos públicos, dos zonas separadas

- **Sitio público** (`/inicio`, `/servicios`, `/galeria`, `/nosotros`,
  `/contacto`): para el **cliente final**, quien busca información de la
  peluquería y sus servicios. No requiere login.
- **Intranet** (`/login` → `/intranet/...`): para el **personal /
  administración del negocio**, quien gestiona el **inventario de
  productos** y las ventas. El acceso está protegido por un login real con
  JWT conectado al backend. El botón de acceso está en la parte superior
  derecha del sitio público ("Iniciar sesión").

## Tecnologías

- **Frontend:** Angular 22 (standalone components), Bootstrap 5.2 +
  Bootstrap Icons (tema "Start Bootstrap" adaptado a la paleta de la
  peluquería).
- **Backend:** Spring Boot (carpeta `backend/`), Spring Security + JWT,
  Spring Data JPA, MySQL.

## Cómo ejecutar el proyecto completo

### 1. Base de datos (MySQL)

Ejecuta el script completo **`backend/src/main/resources/db/peluqueria_inventario.sql`**
en MySQL Workbench (o en la consola de MySQL) — crea la base de datos, las
7 tablas y los datos iniciales (roles, un usuario administrador de
prueba, 3 categorías y 3 proveedores de ejemplo). Configura las credenciales
iniciales según el script SQL y ajusta tu usuario/contraseña local en
`backend/src/main/resources/application.properties`
(`spring.datasource.username` / `spring.datasource.password`).

### 2. Backend (carpeta `backend/`)

Requiere JDK 21+ (incluye Maven Wrapper, no necesitas instalar Maven).
**Corre primero el script SQL del paso 1**, luego:
