"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

interface Cliente {
  id: number
  nombre: string
}

export default function NuevoVehiculoPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loadingClientes, setLoadingClientes] = useState(true)

  const [formData, setFormData] = useState({
    patente: "",
    marca: "",
    modelo: "",
    anio: new Date().getFullYear(),
    color: "",
    kilometraje: 0,
    cliente_id: "",
  })

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const response = await fetch("/api/clientes")
        if (!response.ok) {
          throw new Error("Error al cargar los clientes")
        }
        const data = await response.json()
        setClientes(data)
        setLoadingClientes(false)
      } catch (error) {
        console.error("Error:", error)
        setLoadingClientes(false)
        toast.error("Error al cargar los clientes")
      }
    }

    fetchClientes()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/vehiculos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          anio: Number.parseInt(formData.anio.toString()),
          kilometraje: Number.parseInt(formData.kilometraje.toString()),
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error al crear el vehículo")
      }

      const data = await response.json()
      toast.success("Vehículo creado correctamente")
      router.push("/vehiculos")
    } catch (error: any) {
      console.error("Error:", error)
      toast.error(error.message || "Error al crear el vehículo")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Nuevo Vehículo</h1>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Información del Vehículo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patente">Patente *</Label>
                <Input
                  id="patente"
                  name="patente"
                  value={formData.patente}
                  onChange={handleChange}
                  required
                  placeholder="ABC123"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marca">Marca *</Label>
                <Input id="marca" name="marca" value={formData.marca} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="modelo">Modelo *</Label>
                <Input id="modelo" name="modelo" value={formData.modelo} onChange={handleChange} required />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="anio">Año *</Label>
                <Input
                  id="anio"
                  name="anio"
                  type="number"
                  value={formData.anio}
                  onChange={handleChange}
                  required
                  min={1900}
                  max={new Date().getFullYear() + 1}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input id="color" name="color" value={formData.color} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kilometraje">Kilometraje *</Label>
                <Input
                  id="kilometraje"
                  name="kilometraje"
                  type="number"
                  value={formData.kilometraje}
                  onChange={handleChange}
                  required
                  min={0}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cliente_id">Cliente *</Label>
              {loadingClientes ? (
                <p className="text-sm text-muted-foreground">Cargando clientes...</p>
              ) : (
                <Select
                  value={formData.cliente_id}
                  onValueChange={(value) => handleSelectChange("cliente_id", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clientes.map((cliente) => (
                      <SelectItem key={cliente.id} value={cliente.id.toString()}>
                        {cliente.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Link href="/vehiculos">
              <Button variant="outline" type="button">
                Cancelar
              </Button>
            </Link>
            <Button type="submit" disabled={loading || loadingClientes}>
              {loading ? "Guardando..." : "Guardar Vehículo"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
