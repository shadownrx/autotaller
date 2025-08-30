import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const ingreso = await prisma.ingreso.findUnique({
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

    if (!ingreso) {
      return NextResponse.json({ error: "Ingreso no encontrado" }, { status: 404 })
    }

    return NextResponse.json(ingreso)
  } catch (error) {
    console.error("Error al obtener ingreso:", error)
    return NextResponse.json({ error: "Error al obtener ingreso" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const ingreso = await prisma.ingreso.update({
      where: {
        id: params.id,
      },
      data,
    })
    return NextResponse.json(ingreso)
  } catch (error) {
    console.error("Error al actualizar ingreso:", error)
    return NextResponse.json({ error: "Error al actualizar ingreso" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.ingreso.delete({
      where: {
        id: params.id,
      },
    })
    return NextResponse.json({ message: "Ingreso eliminado correctamente" })
  } catch (error) {
    console.error("Error al eliminar ingreso:", error)
    return NextResponse.json({ error: "Error al eliminar ingreso" }, { status: 500 })
  }
}
