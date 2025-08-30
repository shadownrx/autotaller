import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const movimientos = await prisma.movimientoStock.findMany({
      include: {
        producto: true,
      },
      orderBy: {
        fecha: "desc",
      },
    })
    return NextResponse.json(movimientos)
  } catch (error) {
    console.error("Error al obtener movimientos de stock:", error)
    return NextResponse.json({ error: "Error al obtener movimientos de stock" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { productoId, tipo, cantidad, ...movimientoData } = data

    // Iniciar una transacción para actualizar el stock y crear el movimiento
    const [producto, movimiento] = await prisma.$transaction([
      // Actualizar el stock del producto
      prisma.producto.update({
        where: {
          id: productoId,
        },
        data: {
          stock: {
            // Incrementar o decrementar según el tipo de movimiento
            [tipo === "Entrada" ? "increment" : "decrement"]: cantidad,
          },
        },
      }),
      // Crear el registro de movimiento
      prisma.movimientoStock.create({
        data: {
          tipo,
          cantidad,
          productoId,
          ...movimientoData,
        },
        include: {
          producto: true,
        },
      }),
    ])

    return NextResponse.json(movimiento, { status: 201 })
  } catch (error) {
    console.error("Error al crear movimiento de stock:", error)
    return NextResponse.json({ error: "Error al crear movimiento de stock" }, { status: 500 })
  }
}
