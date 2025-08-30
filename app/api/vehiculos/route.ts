import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const result = await query(`
      SELECT v.*, c.nombre as cliente_nombre
      FROM vehiculos v
      JOIN clientes c ON v.cliente_id = c.id
      ORDER BY v.patente
    `)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Error al obtener vehículos:", error)
    return NextResponse.json({ error: "Error al obtener vehículos" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { patente, marca, modelo, anio, color, kilometraje, cliente_id } = await request.json()

    // Verificar si la patente ya existe
    const existingVehiculo = await query(
      `
      SELECT id FROM vehiculos WHERE patente = $1
    `,
      [patente],
    )

    if (existingVehiculo.rows.length > 0) {
      return NextResponse.json({ error: "Ya existe un vehículo con esa patente" }, { status: 400 })
    }

    const result = await query(
      `
      INSERT INTO vehiculos (patente, marca, modelo, anio, color, kilometraje, cliente_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `,
      [patente.toUpperCase(), marca, modelo, anio, color || null, kilometraje, cliente_id],
    )

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error("Error al crear vehículo:", error)
    return NextResponse.json({ error: "Error al crear vehículo" }, { status: 500 })
  }
}
