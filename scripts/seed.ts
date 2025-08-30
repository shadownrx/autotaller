import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Limpiar la base de datos
  await prisma.repuestoServicio.deleteMany()
  await prisma.movimientoStock.deleteMany()
  await prisma.movimientoCaja.deleteMany()
  await prisma.servicio.deleteMany()
  await prisma.ingreso.deleteMany()
  await prisma.lavado.deleteMany()
  await prisma.cita.deleteMany()
  await prisma.vehiculo.deleteMany()
  await prisma.cliente.deleteMany()
  await prisma.producto.deleteMany()

  console.log("Base de datos limpiada")

  // Crear clientes
  const cliente1 = await prisma.cliente.create({
    data: {
      nombre: "Juan Pérez",
      telefono: "+56 9 1234 5678",
      email: "juan.perez@ejemplo.com",
      direccion: "Av. Principal 123, Santiago",
    },
  })

  const cliente2 = await prisma.cliente.create({
    data: {
      nombre: "María González",
      telefono: "+56 9 8765 4321",
      email: "maria.gonzalez@ejemplo.com",
      direccion: "Calle Secundaria 456, Santiago",
    },
  })

  const cliente3 = await prisma.cliente.create({
    data: {
      nombre: "Carlos Rodríguez",
      telefono: "+56 9 2345 6789",
      email: "carlos.rodriguez@ejemplo.com",
      direccion: "Pasaje Los Pinos 789, Santiago",
    },
  })

  console.log("Clientes creados")

  // Crear vehículos
  const vehiculo1 = await prisma.vehiculo.create({
    data: {
      patente: "ABC123",
      marca: "Toyota",
      modelo: "Corolla",
      anio: 2018,
      color: "Blanco",
      kilometraje: 65000,
      clienteId: cliente1.id,
    },
  })

  const vehiculo2 = await prisma.vehiculo.create({
    data: {
      patente: "DEF456",
      marca: "Honda",
      modelo: "Civic",
      anio: 2020,
      color: "Azul",
      kilometraje: 35000,
      clienteId: cliente2.id,
    },
  })

  const vehiculo3 = await prisma.vehiculo.create({
    data: {
      patente: "GHI789",
      marca: "Nissan",
      modelo: "Sentra",
      anio: 2019,
      color: "Rojo",
      kilometraje: 45000,
      clienteId: cliente3.id,
    },
  })

  console.log("Vehículos creados")

  // Crear productos
  const producto1 = await prisma.producto.create({
    data: {
      codigo: "FIL-001",
      nombre: "Filtro de aceite Toyota",
      categoria: "Filtros de aceite",
      compatibilidad: "Toyota Corolla, Yaris, RAV4",
      stock: 15,
      stockMinimo: 5,
      precio: 8500,
      ubicacion: "Estante A-1",
      proveedor: "AutoPartes S.A.",
    },
  })

  const producto2 = await prisma.producto.create({
    data: {
      codigo: "ACE-001",
      nombre: "Aceite sintético 5W-30 (1L)",
      categoria: "Aceites",
      compatibilidad: "Múltiples vehículos",
      stock: 25,
      stockMinimo: 10,
      precio: 12000,
      ubicacion: "Estante B-1",
      proveedor: "Lubricantes Express",
    },
  })

  console.log("Productos creados")

  // Crear servicios
  const servicio1 = await prisma.servicio.create({
    data: {
      tipo: "Cambio de aceite",
      categoria: "Mantenimiento",
      descripcion: "Cambio de aceite y filtro. Se utilizó aceite sintético 5W-30.",
      fechaServicio: new Date("2023-04-15"),
      fechaFinalizacion: new Date("2023-04-15T16:30:00"),
      estado: "Completado",
      kilometraje: 65000,
      proximoServicio: 75000,
      observaciones: "Se recomienda próximo cambio a los 75,000 km o en 6 meses, lo que ocurra primero.",
      tecnico: "Carlos Martínez",
      costo: 45000,
      vehiculoId: vehiculo1.id,
      repuestos: {
        create: [
          {
            cantidad: 1,
            productoId: producto1.id,
          },
          {
            cantidad: 4,
            productoId: producto2.id,
          },
        ],
      },
    },
  })

  console.log("Servicios creados")

  // Crear ingresos
  const ingreso1 = await prisma.ingreso.create({
    data: {
      tipoServicio: "Cambio de aceite",
      descripcion: "Cambio de aceite y filtro. Se utilizará aceite sintético 5W-30.",
      fechaIngreso: new Date("2023-04-15T09:30:00"),
      fechaEstimadaEntrega: new Date("2023-04-15T16:00:00"),
      estado: "En proceso",
      tecnico: "Carlos Martínez",
      costo: 45000,
      vehiculoId: vehiculo1.id,
    },
  })

  console.log("Ingresos creados")

  // Crear lavados
  const lavado1 = await prisma.lavado.create({
    data: {
      tipo: "Detailing Completo",
      categoria: "Detailing",
      descripcion: "Lavado detailing completo con tratamiento cerámico y limpieza de tapicería.",
      fecha: new Date("2023-04-15T10:30:00"),
      fechaFinalizacion: new Date("2023-04-15T12:45:00"),
      duracion: "2 horas 15 minutos",
      estado: "Completado",
      precio: 45000,
      tecnico: "Carlos Martínez",
      vehiculoId: vehiculo1.id,
      serviciosIncluidos: [
        "Lavado exterior con shampoo pH neutro",
        "Limpieza de llantas y neumáticos",
        "Limpieza de vidrios y espejos",
        "Aspirado completo de interior",
        "Limpieza de tablero y consola",
        "Limpieza de tapicería",
        "Aplicación de protector UV en plásticos",
        "Aplicación de cera de carnauba",
      ],
      productosUtilizados: [
        "Shampoo pH neutro premium",
        "Limpiador de llantas profesional",
        "Limpiador de vidrios sin amoníaco",
        "Limpiador de tapicería enzimático",
        "Protector UV para plásticos",
        "Cera de carnauba de alta duración",
      ],
      observaciones:
        "Cliente solicitó atención especial en manchas de tapicería. Se aplicó tratamiento enzimático con excelentes resultados.",
    },
  })

  console.log("Lavados creados")

  // Crear citas
  const cita1 = await prisma.cita.create({
    data: {
      fecha: new Date("2023-04-15"),
      hora: "09:00",
      duracion: "1 hora",
      servicio: "Cambio de aceite",
      estado: "Confirmada",
      notas: "Cliente habitual. Solicita aceite sintético.",
      clienteId: cliente1.id,
      vehiculoId: vehiculo1.id,
      tecnicoAsignado: "Carlos Martínez",
      pagado: true,
      montoPagado: 15000,
      fechaPago: new Date("2023-04-10"),
      metodoPago: "Tarjeta de crédito",
    },
  })

  console.log("Citas creadas")

  // Crear movimientos de stock
  const movimientoStock1 = await prisma.movimientoStock.create({
    data: {
      tipo: "Entrada",
      cantidad: 10,
      fecha: new Date("2023-04-10"),
      notas: "Compra a proveedor AutoPartes S.A.",
      usuario: "Juan Pérez",
      productoId: producto1.id,
    },
  })

  const movimientoStock2 = await prisma.movimientoStock.create({
    data: {
      tipo: "Salida",
      cantidad: 1,
      fecha: new Date("2023-04-15"),
      notas: "Servicio #SRV-1001 - Toyota Corolla ABC123",
      usuario: "María González",
      productoId: producto1.id,
    },
  })

  console.log("Movimientos de stock creados")

  // Crear movimientos de caja
  const movimientoCaja1 = await prisma.movimientoCaja.create({
    data: {
      tipo: "Ingreso",
      monto: 45000,
      descripcion: "Pago por servicio #SRV-1001",
      fecha: new Date("2023-04-15"),
      metodoPago: "Efectivo",
      usuario: "Juan Pérez",
    },
  })

  const movimientoCaja2 = await prisma.movimientoCaja.create({
    data: {
      tipo: "Egreso",
      monto: 25000,
      descripcion: "Compra de repuestos",
      fecha: new Date("2023-04-15"),
      metodoPago: "Transferencia",
      usuario: "María González",
    },
  })

  console.log("Movimientos de caja creados")

  console.log("Base de datos inicializada correctamente")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
