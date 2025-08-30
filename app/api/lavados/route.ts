import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const lavados = await prisma.lavado.findMany({
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
      },
      orderBy: {
        fecha: "desc",
      },
    })
    return NextResponse.json(lavados)
  } catch (error) {
    console.error("Error al obtener lavados:", error)
    return NextResponse.json({ error: "Error al obtener lavados" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const lavado = await prisma.lavado.create({
      data,
      include: {
        vehiculo: {
          include: {
            cliente: true,
          },
        },
      },
    })
    return NextResponse.json(lavado, { status: 201 })
  } catch (error) {
    console.error("Error al crear lavado:", error)
    return NextResponse.json({ error: "Error al crear lavado" }, { status: 500 })
  }
}
