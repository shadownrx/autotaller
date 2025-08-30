import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Car, DollarSign, Search, CheckCircle, Clock, AlertCircle, Droplets } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import dynamic from "next/dynamic"

const RecentServicesChart = dynamic(
  () => import("@/components/recent-services-chart").then((mod) => mod.RecentServicesChart),
  {
    ssr: false,
    loading: () => <div className="h-48 flex items-center justify-center text-sm text-gray-500">Cargando gráfico…</div>,
  }
)

const StatusDistributionChart = dynamic(
  () => import("@/components/status-distribution-chart").then((mod) => mod.StatusDistributionChart),
  {
    ssr: false,
    loading: () => <div className="h-48 flex items-center justify-center text-sm text-gray-500">Cargando gráfico…</div>,
  }
)

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Bienvenido al sistema de gestión de Taller Auto</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Vehículos en Taller"
          value="12"
          description="3 pendientes de entrega"
          icon={<Car className="h-5 w-5 text-blue-500" />}
          trend="+2 desde ayer"
          trendUp={true}
        />
        <StatCard
          title="Servicios Completados"
          value="28"
          description="Esta semana"
          icon={<CheckCircle className="h-5 w-5 text-green-500" />}
          trend="+5 vs semana anterior"
          trendUp={true}
        />
        <StatCard
          title="Ingresos"
          value="$1.2M"
          description="Este mes"
          icon={<DollarSign className="h-5 w-5 text-emerald-500" />}
          trend="+15% vs mes anterior"
          trendUp={true}
        />
        <StatCard
          title="Tiempo Promedio"
          value="2.4 días"
          description="Por servicio"
          icon={<Clock className="h-5 w-5 text-amber-500" />}
          trend="-0.3 días vs mes anterior"
          trendUp={false}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Servicios Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentServicesChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Estado de Servicios</CardTitle>
          </CardHeader>
          <CardContent>
            <StatusDistributionChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Car className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
              Registrar Ingreso
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">Registrar un nuevo ingreso de vehículo al taller</div>
            <Button asChild className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
              <Link href="/admin/ingresos/nuevo">
                Registrar <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950 dark:to-indigo-900 border-indigo-200 dark:border-indigo-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Droplets className="h-4 w-4 mr-2 text-indigo-600 dark:text-indigo-400" />
              Servicio de Lavado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">Gestionar servicios de lavado detailing y económico</div>
            <Button
              asChild
              variant="outline"
              className="mt-4 w-full border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-800"
            >
              <Link href="/admin/lavado">
                Gestionar <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Search className="h-4 w-4 mr-2 text-purple-600 dark:text-purple-400" />
              Buscar Vehículo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">Buscar vehículos y consultar su historial de servicios</div>
            <Button
              asChild
              variant="outline"
              className="mt-4 w-full border-purple-300 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-800"
            >
              <Link href="/admin/vehiculos">
                Buscar <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
              Agenda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">Gestionar la agenda de servicios y reservas de clientes</div>
            <Button asChild className="mt-4 w-full bg-green-600 hover:bg-green-700">
              <Link href="/admin/agenda">
                Ver Agenda <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Servicios Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Cambio de aceite</div>
                  <div className="text-sm text-muted-foreground">ABC123 - Juan Pérez</div>
                </div>
                <div className="text-sm text-amber-600 dark:text-amber-400">En proceso</div>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Reparación de frenos</div>
                  <div className="text-sm text-muted-foreground">DEF456 - María González</div>
                </div>
                <div className="text-sm text-muted-foreground">Pendiente</div>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Alineación y balanceo</div>
                  <div className="text-sm text-muted-foreground">GHI789 - Carlos Rodríguez</div>
                </div>
                <div className="text-sm text-amber-600 dark:text-amber-400">En proceso</div>
              </div>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/admin/ingresos">Ver todos los servicios</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Reservas Recientes</CardTitle>
            <Clock className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Cambio de aceite</div>
                  <div className="text-sm text-muted-foreground">ABC123 - Juan Pérez</div>
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">Confirmada</div>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Lavado Detailing</div>
                  <div className="text-sm text-muted-foreground">DEF456 - María González</div>
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">Confirmada</div>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">Diagnóstico general</div>
                  <div className="text-sm text-muted-foreground">GHI789 - Carlos Rodríguez</div>
                </div>
                <div className="text-sm text-amber-600 dark:text-amber-400">Pendiente</div>
              </div>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/admin/agenda">Ver todas las reservas</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
