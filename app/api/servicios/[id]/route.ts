import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const servicio = await prisma.servicio.findUnique({
      where: {
        id: params.id,
      },
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
        repuestos: {
          include: {
            producto: true,
          },
        },
      },
    })

    if (!servicio) {
      return NextResponse.json({ error: "Servicio no encontrado" }, { status: 404 })
    }

    return NextResponse.json(servicio)
  } catch (error) {
    console.error("Error al obtener servicio:", error)
    return NextResponse.json({ error: "Error al obtener servicio" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const { repuestos, ...servicioData } = data

    // Actualizar el servicio
    const servicio = await prisma.servicio.update({
      where: {
        id: params.id,
      },
      data: servicioData,
    })

    // Si hay repuestos, actualizar la relación
    if (repuestos && repuestos.length > 0) {
      // Eliminar relaciones existentes
      await prisma.repuestoServicio.deleteMany({
        where: {
          servicioId: params.id,
        },
      })

      // Crear nuevas relaciones
      for (const repuesto of repuestos) {
        await prisma.repuestoServicio.create({
          data: {
            cantidad: repuesto.cantidad,
            productoId: repuesto.productoId,
            servicioId: params.id,
          },
        })
      }
    }

    return NextResponse.json(servicio)
  } catch (error) {
    console.error("Error al actualizar servicio:", error)
    return NextResponse.json({ error: "Error al actualizar servicio" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Eliminar primero las relaciones con repuestos
    await prisma.repuestoServicio.deleteMany({
      where: {
        servicioId: params.id,
      },
    })

    // Luego eliminar el servicio
    await prisma.servicio.delete({
      where: {
        id: params.id,
      },
    })
    return NextResponse.json({ message: "Servicio eliminado correctamente" })
  } catch (error) {
    console.error("Error al eliminar servicio:", error)
    return NextResponse.json({ error: "Error al eliminar servicio" }, { status: 500 })
  }
}
