import { NextResponse } from "next/server"
import { seedDatabase } from "@/lib/seed-db"

export async function GET() {
  try {
    const result = await seedDatabase()
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error al poblar la base de datos:", error)
    return NextResponse.json({ success: false, error: "Error al poblar la base de datos" }, { status: 500 })
  }
}
