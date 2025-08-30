import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const producto = await prisma.producto.findUnique({
      where: {
        id: params.id,
      },
      include: {
        movimientos: {
          orderBy: {
            fecha: "desc",
          },
        },
      },
    })

    if (!producto) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 })
    }

    return NextResponse.json(producto)
  } catch (error) {
    console.error("Error al obtener producto:", error)
    return NextResponse.json({ error: "Error al obtener producto" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const producto = await prisma.producto.update({
      where: {
        id: params.id,
      },
      data,
    })
    return NextResponse.json(producto)
  } catch (error) {
    console.error("Error al actualizar producto:", error)
    return NextResponse.json({ error: "Error al actualizar producto" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Verificar si el producto está siendo utilizado en servicios
    const repuestosServicios = await prisma.repuestoServicio.findMany({
      where: {
        productoId: params.id,
      },
    })

    if (repuestosServicios.length > 0) {
      return NextResponse.json(
        { error: "No se puede eliminar el producto porque está siendo utilizado en servicios" },
        { status: 400 },
      )
    }

    // Eliminar primero los movimientos asociados
    await prisma.movimientoStock.deleteMany({
      where: {
        productoId: params.id,
      },
    })

    // Luego eliminar el producto
    await prisma.producto.delete({
      where: {
        id: params.id,
      },
    })
    return NextResponse.json({ message: "Producto eliminado correctamente" })
  } catch (error) {
    console.error("Error al eliminar producto:", error)
    return NextResponse.json({ error: "Error al eliminar producto" }, { status: 500 })
  }
}
