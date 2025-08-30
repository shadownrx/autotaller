import { NextResponse } from "next/server"
import { sql } from "@vercel/postgres"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const clienteId = searchParams.get("clienteId")
    const vehiculoId = searchParams.get("vehiculoId")
    const fecha = searchParams.get("fecha")
    const estado = searchParams.get("estado")

    let query = `
      SELECT c.*, 
             cl.nombre as cliente_nombre,
             v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
      FROM citas c
      LEFT JOIN clientes cl ON c.cliente_id = cl.id
      LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
      WHERE 1=1
    `

    const params = []

    if (clienteId) {
      params.push(clienteId)
      query += ` AND c.cliente_id = $${params.length}`
    }

    if (vehiculoId) {
      params.push(vehiculoId)
      query += ` AND c.vehiculo_id = $${params.length}`
    }

    if (fecha) {
      params.push(fecha)
      query += ` AND c.fecha::date = $${params.length}::date`
    }

    if (estado) {
      params.push(estado)
      query += ` AND c.estado = $${params.length}`
    }

    query += ` ORDER BY c.fecha DESC, c.hora ASC`

    const { rows } = await sql.query(query, params)

    // Transformar los datos para mantener la misma estructura que antes
    const formattedCitas = rows.map((cita) => ({
      id: cita.id,
      fecha: cita.fecha,
      hora: cita.hora,
      duracion: cita.duracion,
      servicio: cita.servicio,
      estado: cita.estado,
      notas: cita.notas,
      clienteId: cita.cliente_id,
      vehiculoId: cita.vehiculo_id,
      tecnicoAsignado: cita.tecnico_asignado,
      pagado: cita.pagado,
      montoPagado: cita.monto_pagado,
      fechaPago: cita.fecha_pago,
      metodoPago: cita.metodo_pago,
      createdAt: cita.created_at,
      updatedAt: cita.updated_at,
      cliente: {
        nombre: cita.cliente_nombre,
      },
      vehiculo: {
        patente: cita.vehiculo_patente,
        marca: cita.vehiculo_marca,
        modelo: cita.vehiculo_modelo,
      },
    }))

    return NextResponse.json(formattedCitas)
  } catch (error) {
    console.error("Error al obtener citas:", error)
    return NextResponse.json({ error: "Error al obtener citas" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const {
      fecha,
      hora,
      duracion,
      servicio,
      estado,
      notas,
      clienteId,
      vehiculoId,
      tecnicoAsignado,
      pagado,
      montoPagado,
      fechaPago,
      metodoPago,
    } = data

    const { rows } = await sql`
      INSERT INTO citas (
        fecha,
        hora,
        duracion,
        servicio,
        estado,
        notas,
        cliente_id,
        vehiculo_id,
        tecnico_asignado,
        pagado,
        monto_pagado,
        fecha_pago,
        metodo_pago,
        created_at,
        updated_at
      ) VALUES (
        ${fecha},
        ${hora},
        ${duracion},
        ${servicio},
        ${estado || "Pendiente"},
        ${notas || null},
        ${clienteId},
        ${vehiculoId},
        ${tecnicoAsignado || null},
        ${pagado !== undefined ? pagado : false},
        ${montoPagado || null},
        ${fechaPago || null},
        ${metodoPago || null},
        NOW(),
        NOW()
      )
      RETURNING *
    `

    return NextResponse.json(rows[0])
  } catch (error) {
    console.error("Error al crear cita:", error)
    return NextResponse.json({ error: "Error al crear cita" }, { status: 500 })
  }
}
