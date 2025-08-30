import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const servicios = await prisma.servicio.findMany({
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
      orderBy: {
        fechaServicio: "desc",
      },
    })
    return NextResponse.json(servicios)
  } catch (error) {
    console.error("Error al obtener servicios:", error)
    return NextResponse.json({ error: "Error al obtener servicios" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { repuestos, ...servicioData } = data

    const servicio = await prisma.servicio.create({
      data: {
        ...servicioData,
        repuestos: {
          create: repuestos || [],
        },
      },
      include: {
        vehiculo: true,
        repuestos: {
          include: {
            producto: true,
          },
        },
      },
    })
    return NextResponse.json(servicio, { status: 201 })
  } catch (error) {
    console.error("Error al crear servicio:", error)
    return NextResponse.json({ error: "Error al crear servicio" }, { status: 500 })
  }
}
