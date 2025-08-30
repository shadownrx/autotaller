import { exec } from "child_process"
import { promisify } from "util"

const execAsync = promisify(exec)

async function main() {
  try {
    console.log("Ejecutando migraciones de Prisma...")

    // Crear la migración inicial
    await execAsync("npx prisma migrate dev --name init")

    console.log("Migraciones completadas correctamente")

    // Generar el cliente de Prisma
    await execAsync("npx prisma generate")

    console.log("Cliente de Prisma generado correctamente")

    // Ejecutar el script de seed
    console.log("Ejecutando script de seed...")
    await execAsync("npm run db:seed")

    console.log("Base de datos inicializada correctamente")
  } catch (error) {
    console.error("Error al ejecutar las migraciones:", error)
    process.exit(1)
  }
}

main()
