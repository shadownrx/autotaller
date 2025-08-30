import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Car, Clock, PenToolIcon as Tool, Wrench } from "lucide-react"
import { PrismaClient } from "@prisma/client"

// Inicialización simple de Prisma (mover a lib/db.ts luego)
const prisma = (globalThis as any).__prismaClient || new PrismaClient()
if (process.env.NODE_ENV !== "production") {
  ;(globalThis as any).__prismaClient = prisma
}

async function fetchServiceCount(): Promise<number> {
  try {
    // Ajusta el modelo y la tabla según tu esquema Prisma (p.ej. service)
    const count = await prisma.service.count()
    return count
  } catch (e) {
    // Si no existe la tabla/modelo aún, devolver un valor por defecto para no romper la UI
    return 3
  }
}

export default async function Home() {
  const serviceCount = await fetchServiceCount()
  return (
    <div className="space-y-12">
      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Servicio automotriz de calidad
              </h1>
              <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Somos especialistas en mantenimiento y reparación de vehículos. Nuestro equipo de técnicos certificados
                está listo para atender su auto.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/reservas" className="inline-block">
                  <Button className="mt-4">
                    Reservar Ahora <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/servicios" className="inline-block">
                  <Button variant="outline" className="mt-4">
                    Ver Servicios <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-[300px] w-full overflow-hidden rounded-xl bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Car className="h-32 w-32 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Nuestros Servicios</h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Ofrecemos una amplia gama de servicios para mantener su vehículo en óptimas condiciones. Actualmente
                tenemos {serviceCount} servicio{serviceCount === 1 ? "" : "s"} disponibles.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Wrench className="h-8 w-8 text-blue-600" />
                <CardTitle>Mantenimiento</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Cambio de aceite, filtros, frenos, alineación y balanceo, y más.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Tool className="h-8 w-8 text-blue-600" />
                <CardTitle>Reparaciones</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Diagnóstico y reparación de problemas mecánicos, eléctricos y electrónicos.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Clock className="h-8 w-8 text-blue-600" />
                <CardTitle>Reservas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Reserve su hora con anticipación y pague online para asegurar su atención.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-center">
            <Link href="/servicios" className="inline-block">
              <Button variant="outline">
                Ver todos los servicios <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
