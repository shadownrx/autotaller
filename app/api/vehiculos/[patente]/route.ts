import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { patente: string } }) {
  try {
    const patente = params.patente

    const vehiculoResult = await query(
      `
      SELECT v.*, c.nombre as cliente_nombre, c.telefono as cliente_telefono, c.email as cliente_email
      FROM vehiculos v
      JOIN clientes c ON v.cliente_id = c.id
      WHERE v.patente = $1
    `,
      [patente.toUpperCase()],
    )

    if (vehiculoResult.rows.length === 0) {
      return NextResponse.json({ error: "Vehículo no encontrado" }, { status: 404 })
    }

    const vehiculo = vehiculoResult.rows[0]

    // Obtener servicios del vehículo
    const serviciosResult = await query(
      `
      SELECT * FROM servicios WHERE vehiculo_id = $1 ORDER BY fecha_servicio DESC
    `,
      [vehiculo.id],
    )

    // Obtener ingresos del vehículo
    const ingresosResult = await query(
      `
      SELECT * FROM ingresos WHERE vehiculo_id = $1 ORDER BY fecha_ingreso DESC
    `,
      [vehiculo.id],
    )

    // Obtener lavados del vehículo
    const lavadosResult = await query(
      `
      SELECT * FROM lavados WHERE vehiculo_id = $1 ORDER BY fecha DESC
    `,
      [vehiculo.id],
    )

    return NextResponse.json({
      ...vehiculo,
      servicios: serviciosResult.rows,
      ingresos: ingresosResult.rows,
      lavados: lavadosResult.rows,
    })
  } catch (error) {
    console.error("Error al obtener vehículo:", error)
    return NextResponse.json({ error: "Error al obtener vehículo" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { patente: string } }) {
  try {
    const patente = params.patente
    const { marca, modelo, anio, color, kilometraje, cliente_id } = await request.json()

    const result = await query(
      `
      UPDATE vehiculos
      SET marca = $1, modelo = $2, anio = $3, color = $4, kilometraje = $5, cliente_id = $6, updated_at = CURRENT_TIMESTAMP
      WHERE patente = $7
      RETURNING *
    `,
      [marca, modelo, anio, color || null, kilometraje, cliente_id, patente.toUpperCase()],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Vehículo no encontrado" }, { status: 404 })
    }

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error al actualizar vehículo:", error)
    return NextResponse.json({ error: "Error al actualizar vehículo" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { patente: string } }) {
  try {
    const patente = params.patente

    const result = await query(
      `
      DELETE FROM vehiculos
      WHERE patente = $1
      RETURNING id
    `,
      [patente.toUpperCase()],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Vehículo no encontrado" }, { status: 404 })
    }

    return NextResponse.json({ success: true, id: result.rows[0].id })
  } catch (error) {
    console.error("Error al eliminar vehículo:", error)
    return NextResponse.json({ error: "Error al eliminar vehículo" }, { status: 500 })
  }
}
