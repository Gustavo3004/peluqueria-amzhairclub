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
prueba, 3 categorías y 3 proveedores de ejemplo):

- **Correo:** `admin@theamazinghairclub.pe`
- **Contraseña:** `admin123`

Si tu usuario/contraseña de MySQL no son `root` / `mysql`, ajústalos en
`backend/src/main/resources/application.properties`
(`spring.datasource.username` / `spring.datasource.password`).

### 2. Backend (carpeta `backend/`)

Requiere JDK 21+ (incluye Maven Wrapper, no necesitas instalar Maven).
**Corre primero el script SQL del paso 1**, luego:

```
cd backend
./mvnw spring-boot:run        # en Windows: mvnw.cmd spring-boot:run
```

Queda escuchando en `http://localhost:8080`. `ddl-auto=validate` solo
verifica que las tablas coincidan con las entidades de Java — no crea ni
modifica nada, así que si el script SQL no se ejecutó antes, el backend
no va a levantar.

### 3. Frontend (raíz del proyecto)

```
npm install
npm start
```

Abre `http://localhost:4200/`. El frontend llama al backend en
`http://localhost:8080/api/v1/...` (el backend ya permite CORS desde
`localhost:4200`).

## Estructura de páginas

### Sitio público

- **Inicio**, **Servicios**, **Galería**, **Nosotros**, **Contacto**: sin
  login, igual que antes.

### Login e intranet (panel interno de gestión de inventario)

- **Login** (`/login`): ahora es **funcional**: valida el correo y la
  contraseña contra el backend (Spring Security + JWT) y, si son
  correctos, guarda el token y entra al panel.
- **Intranet** (`/intranet`): protegido por un guard — sin sesión iniciada,
  redirige a `/login`. **Todas** las secciones están conectadas al backend:
  - `/intranet/dashboard`: resumen real (productos registrados, productos
    con stock bajo, categorías registradas, valor total del inventario y
    la tabla de alertas de stock bajo), calculado a partir de los
    productos que existan en la base de datos.
  - `/intranet/productos`: CRUD real de productos (nombre, categoría,
    stock, precio).
  - `/intranet/categorias`: CRUD real de categorías de producto.
  - `/intranet/proveedores`: CRUD real de proveedores. **Este módulo no
    venía en el backend del profesor** — le agregué su propia entidad,
    DTO, repositorio, servicio y controlador (`/api/v1/proveedores`),
    siguiendo el mismo patrón que usó él para Categorías, así que también
    quedó 100% conectado a la base de datos.
  - `/intranet/ventas`: registra una venta (carrito de productos +
    cantidad + método de pago) y muestra el historial real de ventas.
  - `/intranet/usuarios`: alta/edición de usuarios del personal y
    activar/desactivar su acceso. **Solo visible para el rol
    administrador** (protegido también con un guard de rol).

## Carpetas obsoletas

Las siguientes carpetas ya **no están referenciadas** en `app.routes.ts`
ni en ninguna plantilla (quedaron huérfanas de iteraciones anteriores del
proyecto) y pueden eliminarse manualmente si se desea un proyecto más
limpio:

- `src/app/pages/reservas/`
- `src/app/pages/registro/`
- `src/app/intranet/reservas-admin/`
- `src/app/intranet/clientes/`
- `src/app/intranet/servicios-admin/`
- `src/app/intranet/movimientos/` (reemplazada por `ventas/`, que sí está
  conectada al backend)

## Personalización

- Colores del tema: `public/css/styles.css`.
- Textos e imágenes de cada página: dentro de `src/app/pages/*/*.html`
  (sitio público) y `src/app/intranet/*/*.html` (panel interno).
