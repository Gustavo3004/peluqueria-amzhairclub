

CREATE DATABASE IF NOT EXISTS peluqueria_inventario_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE peluqueria_inventario_db;


CREATE TABLE IF NOT EXISTS roles (
  id_rol BIGINT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  PRIMARY KEY (id_rol),
  UNIQUE KEY uk_roles_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE IF NOT EXISTS usuario (
  id_usuario BIGINT NOT NULL AUTO_INCREMENT,
  dni VARCHAR(8) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  correo VARCHAR(150) NOT NULL,
  password VARCHAR(255) NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  id_rol BIGINT NOT NULL,
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uk_usuario_dni (dni),
  UNIQUE KEY uk_usuario_correo (correo),
  CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES roles (id_rol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE IF NOT EXISTS categorias (
  id_categoria BIGINT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  descripcion VARCHAR(50) NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY (id_categoria),
  UNIQUE KEY uk_categorias_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS proveedores (
  id_proveedor BIGINT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(150) NOT NULL,
  contacto VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(150),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY (id_proveedor),
  UNIQUE KEY uk_proveedores_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE IF NOT EXISTS productos (
  id_producto BIGINT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(150) NOT NULL,
  stock INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  id_categoria BIGINT NOT NULL,
  PRIMARY KEY (id_producto),
  CONSTRAINT fk_productos_categoria FOREIGN KEY (id_categoria) REFERENCES categorias (id_categoria)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE IF NOT EXISTS ventas (
  id_venta BIGINT NOT NULL AUTO_INCREMENT,
  fecha_venta DATETIME NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  metodo_pago VARCHAR(50) NOT NULL,
  id_usuario BIGINT NOT NULL,
  PRIMARY KEY (id_venta),
  CONSTRAINT fk_ventas_usuario FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE IF NOT EXISTS detalle_venta (
  id_detalle BIGINT NOT NULL AUTO_INCREMENT,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  id_venta BIGINT NOT NULL,
  id_producto BIGINT NOT NULL,
  PRIMARY KEY (id_detalle),
  CONSTRAINT fk_detalle_venta FOREIGN KEY (id_venta) REFERENCES ventas (id_venta),
  CONSTRAINT fk_detalle_producto FOREIGN KEY (id_producto) REFERENCES productos (id_producto)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;



INSERT INTO roles (nombre)
SELECT 'ROLE_ADMIN' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE nombre = 'ROLE_ADMIN');

INSERT INTO roles (nombre)
SELECT 'ROLE_RECEPCION' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE nombre = 'ROLE_RECEPCION');


INSERT INTO usuario (dni, nombres, apellidos, telefono, correo, password, activo, id_rol)
SELECT '00000000', 'Administrador', 'The Amazing Hair Club', '999999999',
       'admin@theamazinghairclub.pe',
       '$2b$10$xcOJxe0o7a8GReVSuoMRK.lLJMARjNDFyga4a1tBtqDzRFQAOmgVK',
       TRUE,
       (SELECT id_rol FROM roles WHERE nombre = 'ROLE_ADMIN')
WHERE NOT EXISTS (SELECT 1 FROM usuario WHERE correo = 'admin@theamazinghairclub.pe');


INSERT INTO categorias (nombre, descripcion, activo)
SELECT 'Cuidado capilar', 'Shampoo, acondicionador y mascarillas', TRUE WHERE NOT EXISTS (SELECT 1 FROM categorias WHERE nombre = 'Cuidado capilar');

INSERT INTO categorias (nombre, descripcion, activo)
SELECT 'Coloracion', 'Tintes, oxidantes y decolorantes', TRUE WHERE NOT EXISTS (SELECT 1 FROM categorias WHERE nombre = 'Coloracion');

INSERT INTO categorias (nombre, descripcion, activo)
SELECT 'Tratamientos', 'Keratina, botox capilar y ampollas', TRUE WHERE NOT EXISTS (SELECT 1 FROM categorias WHERE nombre = 'Tratamientos');


INSERT INTO proveedores (nombre, contacto, telefono, email, activo)
SELECT 'Distribuidora Capilar SAC', 'Jorge Salas', '987111222', 'ventas@distcapilar.pe', TRUE
WHERE NOT EXISTS (SELECT 1 FROM proveedores WHERE nombre = 'Distribuidora Capilar SAC');

INSERT INTO proveedores (nombre, contacto, telefono, email, activo)
SELECT 'Color Pro Peru', 'Marita Leon', '987222333', 'contacto@colorpro.pe', TRUE
WHERE NOT EXISTS (SELECT 1 FROM proveedores WHERE nombre = 'Color Pro Peru');

INSERT INTO proveedores (nombre, contacto, telefono, email, activo)
SELECT 'Insumos Beauty EIRL', 'Diego Rojas', '987333444', 'ventas@insumosbeauty.pe', TRUE
WHERE NOT EXISTS (SELECT 1 FROM proveedores WHERE nombre = 'Insumos Beauty EIRL');
