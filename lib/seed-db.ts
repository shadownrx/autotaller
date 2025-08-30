import { query } from "./db"

export async function seedDatabase() {
  try {
    // Limpiar tablas existentes
    await query("TRUNCATE TABLE citas CASCADE")
    await query("TRUNCATE TABLE movimientos_caja CASCADE")
    await query("TRUNCATE TABLE repuestos_servicios CASCADE")
    await query("TRUNCATE TABLE movimientos_stock CASCADE")
    await query("TRUNCATE TABLE lavados CASCADE")
    await query("TRUNCATE TABLE ingresos CASCADE")
    await query("TRUNCATE TABLE servicios CASCADE")
    await query("TRUNCATE TABLE vehiculos CASCADE")
    await query("TRUNCATE TABLE clientes CASCADE")
    await query("TRUNCATE TABLE productos CASCADE")

    console.log("Tablas limpiadas")

    // Insertar clientes
    const cliente1 = await query(`
      INSERT INTO clientes (nombre, telefono, email, direccion)
      VALUES ('Juan Pérez', '+56 9 1234 5678', 'juan.perez@ejemplo.com', 'Av. Principal 123, Santiago')
      RETURNING id
    `)

    const cliente2 = await query(`
      INSERT INTO clientes (nombre, telefono, email, direccion)
      VALUES ('María González', '+56 9 8765 4321', 'maria.gonzalez@ejemplo.com', 'Calle Secundaria 456, Santiago')
      RETURNING id
    `)

    const cliente3 = await query(`
      INSERT INTO clientes (nombre, telefono, email, direccion)
      VALUES ('Carlos Rodríguez', '+56 9 2345 6789', 'carlos.rodriguez@ejemplo.com', 'Pasaje Los Pinos 789, Santiago')
      RETURNING id
    `)

    console.log("Clientes insertados")

    // Insertar vehículos
    const vehiculo1 = await query(
      `
      INSERT INTO vehiculos (patente, marca, modelo, anio, color, kilometraje, cliente_id)
      VALUES ('ABC123', 'Toyota', 'Corolla', 2018, 'Blanco', 65000, $1)
      RETURNING id
    `,
      [cliente1.rows[0].id],
    )

    const vehiculo2 = await query(
      `
      INSERT INTO vehiculos (patente, marca, modelo, anio, color, kilometraje, cliente_id)
      VALUES ('DEF456', 'Honda', 'Civic', 2020, 'Azul', 35000, $1)
      RETURNING id
    `,
      [cliente2.rows[0].id],
    )

    const vehiculo3 = await query(
      `
      INSERT INTO vehiculos (patente, marca, modelo, anio, color, kilometraje, cliente_id)
      VALUES ('GHI789', 'Nissan', 'Sentra', 2019, 'Rojo', 45000, $1)
      RETURNING id
    `,
      [cliente3.rows[0].id],
    )

    console.log("Vehículos insertados")

    // Insertar productos
    const producto1 = await query(`
      INSERT INTO productos (codigo, nombre, categoria, compatibilidad, stock, stock_minimo, precio, ubicacion, proveedor)
      VALUES ('FIL-001', 'Filtro de aceite Toyota', 'Filtros de aceite', 'Toyota Corolla, Yaris, RAV4', 15, 5, 8500, 'Estante A-1', 'AutoPartes S.A.')
      RETURNING id
    `)

    const producto2 = await query(`
      INSERT INTO productos (codigo, nombre, categoria, compatibilidad, stock, stock_minimo, precio, ubicacion, proveedor)
      VALUES ('ACE-001', 'Aceite sintético 5W-30 (1L)', 'Aceites', 'Múltiples vehículos', 25, 10, 12000, 'Estante B-1', 'Lubricantes Express')
      RETURNING id
    `)

    console.log("Productos insertados")

    // Insertar servicios
    const servicio1 = await query(
      `
      INSERT INTO servicios (tipo, categoria, descripcion, fecha_servicio, fecha_finalizacion, estado, kilometraje, proximo_servicio, observaciones, tecnico, costo, vehiculo_id)
      VALUES ('Cambio de aceite', 'Mantenimiento', 'Cambio de aceite y filtro. Se utilizó aceite sintético 5W-30.', '2023-04-15', '2023-04-15 16:30:00', 'Completado', 65000, 75000, 'Se recomienda próximo cambio a los 75,000 km o en 6 meses, lo que ocurra primero.', 'Carlos Martínez', 45000, $1)
      RETURNING id
    `,
      [vehiculo1.rows[0].id],
    )

    console.log("Servicios insertados")

    // Insertar repuestos usados en servicios
    await query(
      `
      INSERT INTO repuestos_servicios (cantidad, producto_id, servicio_id)
      VALUES (1, $1, $2)
    `,
      [producto1.rows[0].id, servicio1.rows[0].id],
    )

    await query(
      `
      INSERT INTO repuestos_servicios (cantidad, producto_id, servicio_id)
      VALUES (4, $1, $2)
    `,
      [producto2.rows[0].id, servicio1.rows[0].id],
    )

    console.log("Repuestos de servicios insertados")

    // Insertar ingresos
    await query(
      `
      INSERT INTO ingresos (tipo_servicio, descripcion, fecha_ingreso, fecha_estimada_entrega, estado, tecnico, costo, vehiculo_id)
      VALUES ('Cambio de aceite', 'Cambio de aceite y filtro. Se utilizará aceite sintético 5W-30.', '2023-04-15 09:30:00', '2023-04-15 16:00:00', 'En proceso', 'Carlos Martínez', 45000, $1)
    `,
      [vehiculo1.rows[0].id],
    )

    console.log("Ingresos insertados")

    // Insertar lavados
    await query(
      `
      INSERT INTO lavados (tipo, categoria, descripcion, fecha, fecha_finalizacion, duracion, estado, precio, tecnico, vehiculo_id, servicios_incluidos, productos_utilizados, observaciones)
      VALUES (
        'Detailing Completo', 
        'Detailing', 
        'Lavado detailing completo con tratamiento cerámico y limpieza de tapicería.', 
        '2023-04-15 10:30:00', 
        '2023-04-15 12:45:00', 
        '2 horas 15 minutos', 
        'Completado', 
        45000, 
        'Carlos Martínez', 
        $1, 
        ARRAY['Lavado exterior con shampoo pH neutro', 'Limpieza de llantas y neumáticos', 'Limpieza de vidrios y espejos', 'Aspirado completo de interior', 'Limpieza de tablero y consola', 'Limpieza de tapicería', 'Aplicación de protector UV en plásticos', 'Aplicación de cera de carnauba'],
        ARRAY['Shampoo pH neutro premium', 'Limpiador de llantas profesional', 'Limpiador de vidrios sin amoníaco', 'Limpiador de tapicería enzimático', 'Protector UV para plásticos', 'Cera de carnauba de alta duración'],
        'Cliente solicitó atención especial en manchas de tapicería. Se aplicó tratamiento enzimático con excelentes resultados.'
      )
    `,
      [vehiculo1.rows[0].id],
    )

    console.log("Lavados insertados")

    // Insertar citas
    await query(
      `
      INSERT INTO citas (fecha, hora, duracion, servicio, estado, notas, cliente_id, vehiculo_id, tecnico_asignado, pagado, monto_pagado, fecha_pago, metodo_pago)
      VALUES ('2023-04-15', '09:00', '1 hora', 'Cambio de aceite', 'Confirmada', 'Cliente habitual. Solicita aceite sintético.', $1, $2, 'Carlos Martínez', TRUE, 15000, '2023-04-10', 'Tarjeta de crédito')
    `,
      [cliente1.rows[0].id, vehiculo1.rows[0].id],
    )

    console.log("Citas insertadas")

    // Insertar movimientos de stock
    await query(
      `
      INSERT INTO movimientos_stock (tipo, cantidad, fecha, notas, usuario, producto_id)
      VALUES ('Entrada', 10, '2023-04-10', 'Compra a proveedor AutoPartes S.A.', 'Juan Pérez', $1)
    `,
      [producto1.rows[0].id],
    )

    await query(
      `
      INSERT INTO movimientos_stock (tipo, cantidad, fecha, notas, usuario, producto_id)
      VALUES ('Salida', 1, '2023-04-15', 'Servicio #SRV-1001 - Toyota Corolla ABC123', 'María González', $1)
    `,
      [producto1.rows[0].id],
    )

    console.log("Movimientos de stock insertados")

    // Insertar movimientos de caja
    await query(`
      INSERT INTO movimientos_caja (tipo, monto, descripcion, fecha, metodo_pago, usuario)
      VALUES ('Ingreso', 45000, 'Pago por servicio #SRV-1001', '2023-04-15', 'Efectivo', 'Juan Pérez')
    `)

    await query(`
      INSERT INTO movimientos_caja (tipo, monto, descripcion, fecha, metodo_pago, usuario)
      VALUES ('Egreso', 25000, 'Compra de repuestos', '2023-04-15', 'Transferencia', 'María González')
    `)

    console.log("Movimientos de caja insertados")

    console.log("Base de datos poblada correctamente")
    return { success: true }
  } catch (error) {
    console.error("Error al poblar la base de datos:", error)
    return { success: false, error }
  }
}
