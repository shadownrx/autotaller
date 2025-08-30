import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const movimientos = await prisma.movimientoCaja.findMany({
      orderBy: {
        fecha: "desc",
      },
    })
    return NextResponse.json(movimientos)
  } catch (error) {
    console.error("Error al obtener movimientos de caja:", error)
    return NextResponse.json({ error: "Error al obtener movimientos de caja" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const movimiento = await prisma.movimientoCaja.create({
      data,
    })
    return NextResponse.json(movimiento, { status: 201 })
  } catch (error) {
    console.error("Error al crear movimiento de caja:", error)
    return NextResponse.json({ error: "Error al crear movimiento de caja" }, { status: 500 })
  }
}
