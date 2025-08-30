import { NextResponse } from "next/server"
import { initializeDatabase } from "@/lib/init-db"

export async function GET() {
  try {
    const result = await initializeDatabase()
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error)
    return NextResponse.json({ success: false, error: "Error al inicializar la base de datos" }, { status: 500 })
  }
}
