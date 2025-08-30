import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    const clienteResult = await query(
      `
      SELECT * FROM clientes WHERE id = $1
    `,
      [id],
    )

    if (clienteResult.rows.length === 0) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 })
    }

    const vehiculosResult = await query(
      `
      SELECT * FROM vehiculos WHERE cliente_id = $1
    `,
      [id],
    )

    const cliente = {
      ...clienteResult.rows[0],
      vehiculos: vehiculosResult.rows,
    }

    return NextResponse.json(cliente)
  } catch (error) {
    console.error("Error al obtener cliente:", error)
    return NextResponse.json({ error: "Error al obtener cliente" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id
    const { nombre, telefono, email, direccion, observaciones } = await request.json()

    const result = await query(
      `
      UPDATE clientes
      SET nombre = $1, telefono = $2, email = $3, direccion = $4, observaciones = $5, updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING *
    `,
      [nombre, telefono, email || null, direccion || null, observaciones || null, id],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 })
    }

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error al actualizar cliente:", error)
    return NextResponse.json({ error: "Error al actualizar cliente" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    const result = await query(
      `
      DELETE FROM clientes
      WHERE id = $1
      RETURNING id
    `,
      [id],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 })
    }

    return NextResponse.json({ success: true, id: result.rows[0].id })
  } catch (error) {
    console.error("Error al eliminar cliente:", error)
    return NextResponse.json({ error: "Error al eliminar cliente" }, { status: 500 })
  }
}
