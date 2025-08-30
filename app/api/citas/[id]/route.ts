import { NextResponse } from "next/server"
import { sql } from "@vercel/postgres"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { rows } = await sql`
      SELECT c.*, 
             cl.nombre as cliente_nombre, cl.telefono as cliente_telefono, cl.email as cliente_email,
             v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
      FROM citas c
      LEFT JOIN clientes cl ON c.cliente_id = cl.id
      LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
      WHERE c.id = ${params.id}
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 })
    }

    const cita = rows[0]

    // Transformar los datos para mantener la misma estructura que antes
    const formattedCita = {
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
        telefono: cita.cliente_telefono,
        email: cita.cliente_email,
      },
      vehiculo: {
        patente: cita.vehiculo_patente,
        marca: cita.vehiculo_marca,
        modelo: cita.vehiculo_modelo,
      },
    }

    return NextResponse.json(formattedCita)
  } catch (error) {
    console.error("Error al obtener cita:", error)
    return NextResponse.json({ error: "Error al obtener cita" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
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
      UPDATE citas
      SET 
        fecha = ${fecha || null},
        hora = ${hora || null},
        duracion = ${duracion || null},
        servicio = ${servicio || null},
        estado = ${estado || null},
        notas = ${notas || null},
        cliente_id = ${clienteId || null},
        vehiculo_id = ${vehiculoId || null},
        tecnico_asignado = ${tecnicoAsignado || null},
        pagado = ${pagado !== undefined ? pagado : false},
        monto_pagado = ${montoPagado || null},
        fecha_pago = ${fechaPago || null},
        metodo_pago = ${metodoPago || null},
        updated_at = NOW()
      WHERE id = ${params.id}
      RETURNING *
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 })
    }

    return NextResponse.json(rows[0])
  } catch (error) {
    console.error("Error al actualizar cita:", error)
    return NextResponse.json({ error: "Error al actualizar cita" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { rows } = await sql`
      DELETE FROM citas
      WHERE id = ${params.id}
      RETURNING id
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 })
    }

    return NextResponse.json({ message: "Cita eliminada correctamente" })
  } catch (error) {
    console.error("Error al eliminar cita:", error)
    return NextResponse.json({ error: "Error al eliminar cita" }, { status: 500 })
  }
}
