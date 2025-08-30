import { query } from "./db"

export async function initializeDatabase() {
  try {
    // Crear tabla de clientes
    await query(`
      CREATE TABLE IF NOT EXISTS clientes (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        email VARCHAR(255),
        direccion TEXT,
        observaciones TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de vehículos
    await query(`
      CREATE TABLE IF NOT EXISTS vehiculos (
        id SERIAL PRIMARY KEY,
        patente VARCHAR(10) UNIQUE NOT NULL,
        marca VARCHAR(50) NOT NULL,
        modelo VARCHAR(50) NOT NULL,
        anio INTEGER NOT NULL,
        color VARCHAR(30),
        kilometraje INTEGER NOT NULL,
        cliente_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de servicios
    await query(`
      CREATE TABLE IF NOT EXISTS servicios (
        id SERIAL PRIMARY KEY,
        tipo VARCHAR(100) NOT NULL,
        categoria VARCHAR(50) NOT NULL,
        descripcion TEXT NOT NULL,
        fecha_servicio TIMESTAMP NOT NULL,
        fecha_finalizacion TIMESTAMP,
        estado VARCHAR(20) DEFAULT 'Pendiente',
        kilometraje INTEGER NOT NULL,
        proximo_servicio INTEGER,
        observaciones TEXT,
        tecnico VARCHAR(100),
        costo INTEGER NOT NULL,
        vehiculo_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de ingresos
    await query(`
      CREATE TABLE IF NOT EXISTS ingresos (
        id SERIAL PRIMARY KEY,
        tipo_servicio VARCHAR(100) NOT NULL,
        descripcion TEXT NOT NULL,
        fecha_ingreso TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        fecha_estimada_entrega TIMESTAMP,
        estado VARCHAR(20) DEFAULT 'Pendiente',
        tecnico VARCHAR(100),
        costo INTEGER NOT NULL,
        vehiculo_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de lavados
    await query(`
      CREATE TABLE IF NOT EXISTS lavados (
        id SERIAL PRIMARY KEY,
        tipo VARCHAR(100) NOT NULL,
        categoria VARCHAR(50) NOT NULL,
        descripcion TEXT,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        fecha_finalizacion TIMESTAMP,
        duracion VARCHAR(50),
        estado VARCHAR(20) DEFAULT 'Pendiente',
        precio INTEGER NOT NULL,
        tecnico VARCHAR(100),
        vehiculo_id INTEGER NOT NULL,
        servicios_incluidos TEXT[],
        productos_utilizados TEXT[],
        observaciones TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de productos
    await query(`
      CREATE TABLE IF NOT EXISTS productos (
        id SERIAL PRIMARY KEY,
        codigo VARCHAR(20) UNIQUE NOT NULL,
        nombre VARCHAR(255) NOT NULL,
        categoria VARCHAR(100) NOT NULL,
        compatibilidad TEXT,
        stock INTEGER DEFAULT 0,
        stock_minimo INTEGER DEFAULT 5,
        precio INTEGER NOT NULL,
        ubicacion VARCHAR(100),
        proveedor VARCHAR(100),
        notas TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de movimientos de stock
    await query(`
      CREATE TABLE IF NOT EXISTS movimientos_stock (
        id SERIAL PRIMARY KEY,
        tipo VARCHAR(20) NOT NULL,
        cantidad INTEGER NOT NULL,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        notas TEXT,
        usuario VARCHAR(100) NOT NULL,
        producto_id INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de repuestos usados en servicios
    await query(`
      CREATE TABLE IF NOT EXISTS repuestos_servicios (
        id SERIAL PRIMARY KEY,
        cantidad INTEGER NOT NULL,
        producto_id INTEGER NOT NULL,
        servicio_id INTEGER NOT NULL,
        FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
        FOREIGN KEY (servicio_id) REFERENCES servicios(id) ON DELETE CASCADE
      )
    `)

    // Crear tabla de movimientos de caja
    await query(`
      CREATE TABLE IF NOT EXISTS movimientos_caja (
        id SERIAL PRIMARY KEY,
        tipo VARCHAR(20) NOT NULL,
        monto INTEGER NOT NULL,
        descripcion TEXT NOT NULL,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metodo_pago VARCHAR(50) NOT NULL,
        servicio_id INTEGER,
        usuario VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de citas
    await query(`
      CREATE TABLE IF NOT EXISTS citas (
        id SERIAL PRIMARY KEY,
        fecha DATE NOT NULL,
        hora VARCHAR(10) NOT NULL,
        duracion VARCHAR(50) NOT NULL,
        servicio VARCHAR(100) NOT NULL,
        estado VARCHAR(20) DEFAULT 'Pendiente',
        notas TEXT,
        cliente_id INTEGER NOT NULL,
        vehiculo_id INTEGER NOT NULL,
        tecnico_asignado VARCHAR(100),
        pagado BOOLEAN DEFAULT FALSE,
        monto_pagado INTEGER,
        fecha_pago TIMESTAMP,
        metodo_pago VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE
      )
    `)

    console.log("Base de datos inicializada correctamente")
    return { success: true }
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error)
    return { success: false, error }
  }
}
