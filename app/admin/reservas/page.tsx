import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle, Clock, X } from "lucide-react"

export default function AdminReservasPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Reservas</h1>
        <p className="text-muted-foreground">Administre las reservas realizadas por los clientes</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Reservas Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Reservas por confirmar</p>
            <Button asChild variant="ghost" className="mt-4 w-full">
              <Link href="/admin-reservas/pendientes">
                Ver pendientes <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Reservas Confirmadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">Reservas confirmadas para hoy</p>
            <Button asChild variant="ghost" className="mt-4 w-full">
              <Link href="/admin-reservas/confirmadas">
                Ver confirmadas <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Reservas Canceladas</CardTitle>
            <X className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Reservas canceladas este mes</p>
            <Button asChild variant="ghost" className="mt-4 w-full">
              <Link href="/admin-reservas/canceladas">
                Ver canceladas <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reservas Recientes</CardTitle>
          <CardDescription>Últimas reservas realizadas por los clientes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <div className="font-medium">Cambio de aceite</div>
                <div className="text-sm text-muted-foreground">ABC123 - Juan Pérez - 15/04/2023 10:00</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-green-600 dark:text-green-400">Confirmada</div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin-reservas/1">Ver</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <div className="font-medium">Lavado Detailing</div>
                <div className="text-sm text-muted-foreground">DEF456 - María González - 15/04/2023 11:30</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-amber-600 dark:text-amber-400">Pendiente</div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin-reservas/2">Ver</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <div className="font-medium">Diagnóstico general</div>
                <div className="text-sm text-muted-foreground">GHI789 - Carlos Rodríguez - 15/04/2023 14:00</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-green-600 dark:text-green-400">Confirmada</div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin-reservas/3">Ver</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <div className="font-medium">Cambio de frenos</div>
                <div className="text-sm text-muted-foreground">JKL012 - Ana Martínez - 15/04/2023 16:30</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-red-600 dark:text-red-400">Cancelada</div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin-reservas/4">Ver</Link>
                </Button>
              </div>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link href="/admin-reservas/todas">
                Ver todas las reservas <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button asChild>
          <Link href="/agenda">
            <Calendar className="mr-2 h-4 w-4" />
            Ver Agenda
          </Link>
        </Button>
      </div>
    </div>
  )
}
