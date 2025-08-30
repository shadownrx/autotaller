import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const ingresos = await prisma.ingreso.findMany({
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
      },
      orderBy: {
        fechaIngreso: "desc",
      },
    })
    return NextResponse.json(ingresos)
  } catch (error) {
    console.error("Error al obtener ingresos:", error)
    return NextResponse.json({ error: "Error al obtener ingresos" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const ingreso = await prisma.ingreso.create({
      data,
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
      },
    })
    return NextResponse.json(ingreso, { status: 201 })
  } catch (error) {
    console.error("Error al crear ingreso:", error)
    return NextResponse.json({ error: "Error al crear ingreso" }, { status: 500 })
  }
}
