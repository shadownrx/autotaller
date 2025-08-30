import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const result = await query(`
      SELECT c.*, 
        (SELECT json_agg(v) FROM (
          SELECT v.* FROM vehiculos v WHERE v.cliente_id = c.id
        ) v) as vehiculos
      FROM clientes c
      ORDER BY c.nombre
    `)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Error al obtener clientes:", error)
    return NextResponse.json({ error: "Error al obtener clientes" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { nombre, telefono, email, direccion, observaciones } = await request.json()

    const result = await query(
      `
      INSERT INTO clientes (nombre, telefono, email, direccion, observaciones)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `,
      [nombre, telefono, email || null, direccion || null, observaciones || null],
    )

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error("Error al crear cliente:", error)
    return NextResponse.json({ error: "Error al crear cliente" }, { status: 500 })
  }
}
