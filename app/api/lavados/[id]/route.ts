import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const lavado = await prisma.lavado.findUnique({
      where: {
        id: params.id,
      },
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
      },
    })

    if (!lavado) {
      return NextResponse.json({ error: "Lavado no encontrado" }, { status: 404 })
    }

    return NextResponse.json(lavado)
  } catch (error) {
    console.error("Error al obtener lavado:", error)
    return NextResponse.json({ error: "Error al obtener lavado" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const lavado = await prisma.lavado.update({
      where: {
        id: params.id,
      },
      data,
    })
    return NextResponse.json(lavado)
  } catch (error) {
    console.error("Error al actualizar lavado:", error)
    return NextResponse.json({ error: "Error al actualizar lavado" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.lavado.delete({
      where: {
        id: params.id,
      },
    })
    return NextResponse.json({ message: "Lavado eliminado correctamente" })
  } catch (error) {
    console.error("Error al eliminar lavado:", error)
    return NextResponse.json({ error: "Error al eliminar lavado" }, { status: 500 })
  }
}
