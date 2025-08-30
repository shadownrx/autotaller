"use client"

import type React from "react"
import { Inter } from "next/font/google"
import "../globals.css"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, Menu, X } from "lucide-react"
import { useState } from "react"

const inter = Inter({ subsets: ["latin"] })

export default function PublicLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <PublicNavbar />
        <main>{children}</main>
        <PublicFooter />
      </body>
    </html>
  )
}

function PublicNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/(public)" className="flex items-center">
              <Car className="h-6 w-6 mr-2 text-primary" />
              <span className="text-xl font-bold">Taller Auto</span>
            </Link>
          </div>

          {/* Navegación para escritorio */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/(public)" className="text-sm font-medium hover:text-primary">
              Inicio
            </Link>
            <Link href="/(public)/servicios" className="text-sm font-medium hover:text-primary">
              Servicios
            </Link>
            <Link href="/(public)/nosotros" className="text-sm font-medium hover:text-primary">
              Nosotros
            </Link>
            <Link href="/(public)/contacto" className="text-sm font-medium hover:text-primary">
              Contacto
            </Link>
            <Button asChild>
              <Link href="/(public)/reservas">Reservar hora</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/(admin)">Acceso empleados</Link>
            </Button>
          </nav>

          {/* Botón de menú móvil */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/(public)"
              className="block py-2 text-sm font-medium hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="/(public)/servicios"
              className="block py-2 text-sm font-medium hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Servicios
            </Link>
            <Link
              href="/(public)/nosotros"
              className="block py-2 text-sm font-medium hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Nosotros
            </Link>
            <Link
              href="/(public)/contacto"
              className="block py-2 text-sm font-medium hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <div className="pt-2 space-y-2">
              <Button asChild className="w-full">
                <Link href="/(public)/reservas" onClick={() => setIsMenuOpen(false)}>
                  Reservar hora
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/(admin)" onClick={() => setIsMenuOpen(false)}>
                  Acceso empleados
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

function PublicFooter() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold mb-4">Taller Auto</h3>
            <p className="text-sm text-muted-foreground">
              Servicio automotriz de calidad con más de 15 años de experiencia atendiendo a nuestros clientes.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <address className="not-italic text-sm text-muted-foreground">
              <p>Av. Principal 1234</p>
              <p>Ciudad, CP 12345</p>
              <p className="mt-2">Tel: (123) 456-7890</p>
              <p>Email: info@tallerauto.com</p>
            </address>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Horario</h3>
            <div className="text-sm text-muted-foreground">
              <p>Lunes a Viernes: 8:00 - 18:00</p>
              <p>Sábados: 9:00 - 14:00</p>
              <p>Domingos: Cerrado</p>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Taller Auto. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
