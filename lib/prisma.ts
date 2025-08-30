import { sql } from "@vercel/postgres"

// Creamos un objeto compatible con la API de Prisma pero que usa @vercel/postgres
export const prisma = {
  cliente: {
    findMany: async (options: any = {}) => {
      const { where, orderBy, take, skip } = options

      let query = "SELECT * FROM clientes"
      const params: any[] = []

      if (where) {
        const conditions = []
        let paramIndex = 1

        if (where.nombre) {
          conditions.push(`nombre ILIKE $${paramIndex}`)
          params.push(`%${where.nombre}%`)
          paramIndex++
        }

        if (where.email) {
          conditions.push(`email ILIKE $${paramIndex}`)
          params.push(`%${where.email}%`)
          paramIndex++
        }

        if (where.telefono) {
          conditions.push(`telefono ILIKE $${paramIndex}`)
          params.push(`%${where.telefono}%`)
          paramIndex++
        }

        if (conditions.length > 0) {
          query += " WHERE " + conditions.join(" AND ")
        }
      }

      if (orderBy) {
        const field = Object.keys(orderBy)[0]
        const direction = orderBy[field]
        query += ` ORDER BY ${field} ${direction}`
      }

      if (take) {
        query += ` LIMIT ${take}`
      }

      if (skip) {
        query += ` OFFSET ${skip}`
      }

      const result = await sql.query(query, params)
      return result.rows
    },
    findUnique: async (options: any = {}) => {
      const { where } = options

      if (!where || (!where.id && !where.email)) {
        throw new Error("Se requiere un id o email para buscar un cliente")
      }

      let query = "SELECT * FROM clientes WHERE "
      const params: any[] = []

      if (where.id) {
        query += "id = $1"
        params.push(where.id)
      } else if (where.email) {
        query += "email = $1"
        params.push(where.email)
      }

      const result = await sql.query(query, params)
      return result.rows[0] || null
    },
    create: async (options: any = {}) => {
      const { data } = options

      const fields = Object.keys(data)
      const values = Object.values(data)
      const placeholders = fields.map((_, i) => `$${i + 1}`).join(", ")

      const query = `
        INSERT INTO clientes (${fields.join(", ")})
        VALUES (${placeholders})
        RETURNING *
      `

      const result = await sql.query(query, values)
      return result.rows[0]
    },
    update: async (options: any = {}) => {
      const { where, data } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para actualizar un cliente")
      }

      const fields = Object.keys(data)
      const values = Object.values(data)
      const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(", ")

      const query = `
        UPDATE clientes
        SET ${setClause}
        WHERE id = $${fields.length + 1}
        RETURNING *
      `

      const result = await sql.query(query, [...values, where.id])
      return result.rows[0]
    },
    delete: async (options: any = {}) => {
      const { where } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para eliminar un cliente")
      }

      const query = "DELETE FROM clientes WHERE id = $1 RETURNING *"
      const result = await sql.query(query, [where.id])
      return result.rows[0]
    },
  },
  vehiculo: {
    findMany: async (options: any = {}) => {
      const { where, orderBy, take, skip, include } = options

      let query = "SELECT v.* FROM vehiculos v"

      if (include && include.cliente) {
        query = `
          SELECT v.*, c.id as cliente_id, c.nombre as cliente_nombre, c.email as cliente_email, c.telefono as cliente_telefono
          FROM vehiculos v
          LEFT JOIN clientes c ON v.cliente_id = c.id
        `
      }

      const params: any[] = []
      let paramIndex = 1

      if (where) {
        const conditions = []

        if (where.patente) {
          conditions.push(`v.patente ILIKE $${paramIndex}`)
          params.push(`%${where.patente}%`)
          paramIndex++
        }

        if (where.marca) {
          conditions.push(`v.marca ILIKE $${paramIndex}`)
          params.push(`%${where.marca}%`)
          paramIndex++
        }

        if (where.modelo) {
          conditions.push(`v.modelo ILIKE $${paramIndex}`)
          params.push(`%${where.modelo}%`)
          paramIndex++
        }

        if (where.cliente_id) {
          conditions.push(`v.cliente_id = $${paramIndex}`)
          params.push(where.cliente_id)
          paramIndex++
        }

        if (conditions.length > 0) {
          query += " WHERE " + conditions.join(" AND ")
        }
      }

      if (orderBy) {
        const field = Object.keys(orderBy)[0]
        const direction = orderBy[field]
        query += ` ORDER BY v.${field} ${direction}`
      }

      if (take) {
        query += ` LIMIT ${take}`
      }

      if (skip) {
        query += ` OFFSET ${skip}`
      }

      const result = await sql.query(query, params)

      if (include && include.cliente) {
        return result.rows.map((row: any) => {
          const { cliente_id, cliente_nombre, cliente_email, cliente_telefono, ...vehiculo } = row
          return {
            ...vehiculo,
            cliente: cliente_id
              ? {
                  id: cliente_id,
                  nombre: cliente_nombre,
                  email: cliente_email,
                  telefono: cliente_telefono,
                }
              : null,
          }
        })
      }

      return result.rows
    },
    findUnique: async (options: any = {}) => {
      const { where, include } = options

      if (!where || (!where.id && !where.patente)) {
        throw new Error("Se requiere un id o patente para buscar un vehículo")
      }

      let query = "SELECT v.* FROM vehiculos v WHERE "
      const params: any[] = []

      if (where.id) {
        query += "v.id = $1"
        params.push(where.id)
      } else if (where.patente) {
        query += "v.patente = $1"
        params.push(where.patente)
      }

      if (include && include.cliente) {
        query = `
          SELECT v.*, c.id as cliente_id, c.nombre as cliente_nombre, c.email as cliente_email, c.telefono as cliente_telefono
          FROM vehiculos v
          LEFT JOIN clientes c ON v.cliente_id = c.id
          WHERE ${where.id ? "v.id = $1" : "v.patente = $1"}
        `
      }

      const result = await sql.query(query, params)

      if (result.rows.length === 0) {
        return null
      }

      if (include && include.cliente) {
        const row = result.rows[0]
        const { cliente_id, cliente_nombre, cliente_email, cliente_telefono, ...vehiculo } = row
        return {
          ...vehiculo,
          cliente: cliente_id
            ? {
                id: cliente_id,
                nombre: cliente_nombre,
                email: cliente_email,
                telefono: cliente_telefono,
              }
            : null,
        }
      }

      return result.rows[0]
    },
    create: async (options: any = {}) => {
      const { data } = options

      const fields = Object.keys(data)
      const values = Object.values(data)
      const placeholders = fields.map((_, i) => `$${i + 1}`).join(", ")

      const query = `
        INSERT INTO vehiculos (${fields.join(", ")})
        VALUES (${placeholders})
        RETURNING *
      `

      const result = await sql.query(query, values)
      return result.rows[0]
    },
    update: async (options: any = {}) => {
      const { where, data } = options

      if (!where || (!where.id && !where.patente)) {
        throw new Error("Se requiere un id o patente para actualizar un vehículo")
      }

      const fields = Object.keys(data)
      const values = Object.values(data)
      const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(", ")

      let whereClause = ""
      if (where.id) {
        whereClause = `id = $${fields.length + 1}`
        values.push(where.id)
      } else {
        whereClause = `patente = $${fields.length + 1}`
        values.push(where.patente)
      }

      const query = `
        UPDATE vehiculos
        SET ${setClause}
        WHERE ${whereClause}
        RETURNING *
      `

      const result = await sql.query(query, values)
      return result.rows[0]
    },
    delete: async (options: any = {}) => {
      const { where } = options

      if (!where || (!where.id && !where.patente)) {
        throw new Error("Se requiere un id o patente para eliminar un vehículo")
      }

      let query = ""
      const params: any[] = []

      if (where.id) {
        query = "DELETE FROM vehiculos WHERE id = $1 RETURNING *"
        params.push(where.id)
      } else {
        query = "DELETE FROM vehiculos WHERE patente = $1 RETURNING *"
        params.push(where.patente)
      }

      const result = await sql.query(query, params)
      return result.rows[0]
    },
  },
  servicio: {
    findMany: async (options: any = {}) => {
      const { where, orderBy, take, skip, include } = options

      let query = "SELECT s.* FROM servicios s"

      if (include) {
        if (include.vehiculo && include.cliente) {
          query = `
            SELECT s.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo,
                   c.id as cliente_id, c.nombre as cliente_nombre, c.email as cliente_email, c.telefono as cliente_telefono
            FROM servicios s
            LEFT JOIN vehiculos v ON s.vehiculo_id = v.id
            LEFT JOIN clientes c ON v.cliente_id = v.id
          `
        } else if (include.vehiculo) {
          query = `
            SELECT s.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
            FROM servicios s
            LEFT JOIN vehiculos v ON s.vehiculo_id = v.id
          `
        }
      }

      const params: any[] = []
      let paramIndex = 1

      if (where) {
        const conditions = []

        if (where.tipo) {
          conditions.push(`s.tipo ILIKE $${paramIndex}`)
          params.push(`%${where.tipo}%`)
          paramIndex++
        }

        if (where.estado) {
          conditions.push(`s.estado = $${paramIndex}`)
          params.push(where.estado)
          paramIndex++
        }

        if (where.vehiculo_id) {
          conditions.push(`s.vehiculo_id = $${paramIndex}`)
          params.push(where.vehiculo_id)
          paramIndex++
        }

        if (conditions.length > 0) {
          query += " WHERE " + conditions.join(" AND ")
        }
      }

      if (orderBy) {
        const field = Object.keys(orderBy)[0]
        const direction = orderBy[field]
        query += ` ORDER BY s.${field} ${direction}`
      }

      if (take) {
        query += ` LIMIT ${take}`
      }

      if (skip) {
        query += ` OFFSET ${skip}`
      }

      const result = await sql.query(query, params)

      if (include) {
        return result.rows.map((row: any) => {
          const servicio: any = {
            id: row.id,
            tipo: row.tipo,
            descripcion: row.descripcion,
            fecha_inicio: row.fecha_inicio,
            fecha_fin: row.fecha_fin,
            costo: row.costo,
            estado: row.estado,
            vehiculo_id: row.vehiculo_id,
          }

          if (include.vehiculo) {
            servicio.vehiculo = row.vehiculo_id
              ? {
                  id: row.vehiculo_id,
                  patente: row.vehiculo_patente,
                  marca: row.vehiculo_marca,
                  modelo: row.vehiculo_modelo,
                }
              : null

            if (include.cliente && row.cliente_id) {
              servicio.vehiculo.cliente = {
                id: row.cliente_id,
                nombre: row.cliente_nombre,
                email: row.cliente_email,
                telefono: row.cliente_telefono,
              }
            }
          }

          return servicio
        })
      }

      return result.rows
    },
    findUnique: async (options: any = {}) => {
      const { where, include } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para buscar un servicio")
      }

      let query = "SELECT s.* FROM servicios s WHERE s.id = $1"

      if (include) {
        if (include.vehiculo && include.cliente) {
          query = `
            SELECT s.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo,
                   c.id as cliente_id, c.nombre as cliente_nombre, c.email as cliente_email, c.telefono as cliente_telefono
            FROM servicios s
            LEFT JOIN vehiculos v ON s.vehiculo_id = v.id
            LEFT JOIN clientes c ON v.cliente_id = c.id
            WHERE s.id = $1
          `
        } else if (include.vehiculo) {
          query = `
            SELECT s.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
            FROM servicios s
            LEFT JOIN vehiculos v ON s.vehiculo_id = v.id
            WHERE s.id = $1
          `
        }
      }

      const result = await sql.query(query, [where.id])

      if (result.rows.length === 0) {
        return null
      }

      const row = result.rows[0]

      if (include) {
        const servicio: any = {
          id: row.id,
          tipo: row.tipo,
          descripcion: row.descripcion,
          fecha_inicio: row.fecha_inicio,
          fecha_fin: row.fecha_fin,
          costo: row.costo,
          estado: row.estado,
          vehiculo_id: row.vehiculo_id,
        }

        if (include.vehiculo) {
          servicio.vehiculo = row.vehiculo_id
            ? {
                id: row.vehiculo_id,
                patente: row.vehiculo_patente,
                marca: row.vehiculo_marca,
                modelo: row.vehiculo_modelo,
              }
            : null

          if (include.cliente && row.cliente_id) {
            servicio.vehiculo.cliente = {
              id: row.cliente_id,
              nombre: row.cliente_nombre,
              email: row.cliente_email,
              telefono: row.cliente_telefono,
            }
          }
        }

        return servicio
      }

      return row
    },
    create: async (options: any = {}) => {
      const { data } = options

      const fields = Object.keys(data)
      const values = Object.values(data)
      const placeholders = fields.map((_, i) => `$${i + 1}`).join(", ")

      const query = `
        INSERT INTO servicios (${fields.join(", ")})
        VALUES (${placeholders})
        RETURNING *
      `

      const result = await sql.query(query, values)
      return result.rows[0]
    },
    update: async (options: any = {}) => {
      const { where, data } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para actualizar un servicio")
      }

      const fields = Object.keys(data)
      const values = Object.values(data)
      const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(", ")

      const query = `
        UPDATE servicios
        SET ${setClause}
        WHERE id = $${fields.length + 1}
        RETURNING *
      `

      const result = await sql.query(query, [...values, where.id])
      return result.rows[0]
    },
    delete: async (options: any = {}) => {
      const { where } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para eliminar un servicio")
      }

      const query = "DELETE FROM servicios WHERE id = $1 RETURNING *"
      const result = await sql.query(query, [where.id])
      return result.rows[0]
    },
  },
  cita: {
    findMany: async (options: any = {}) => {
      const { where, orderBy, take, skip, include } = options

      let query = "SELECT c.* FROM citas c"

      if (include) {
        if (include.vehiculo && include.cliente) {
          query = `
            SELECT c.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo,
                   cl.id as cliente_id, cl.nombre as cliente_nombre, cl.email as cliente_email, cl.telefono as cliente_telefono
            FROM citas c
            LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
            LEFT JOIN clientes cl ON v.cliente_id = cl.id
          `
        } else if (include.vehiculo) {
          query = `
            SELECT c.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
            FROM citas c
            LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
          `
        }
      }

      const params: any[] = []
      let paramIndex = 1

      if (where) {
        const conditions = []

        if (where.fecha) {
          conditions.push(`c.fecha::date = $${paramIndex}::date`)
          params.push(where.fecha)
          paramIndex++
        }

        if (where.vehiculo_id) {
          conditions.push(`c.vehiculo_id = $${paramIndex}`)
          params.push(where.vehiculo_id)
          paramIndex++
        }

        if (conditions.length > 0) {
          query += " WHERE " + conditions.join(" AND ")
        }
      }

      if (orderBy) {
        const field = Object.keys(orderBy)[0]
        const direction = orderBy[field]
        query += ` ORDER BY c.${field} ${direction}`
      }

      if (take) {
        query += ` LIMIT ${take}`
      }

      if (skip) {
        query += ` OFFSET ${skip}`
      }

      const result = await sql.query(query, params)

      if (include) {
        return result.rows.map((row: any) => {
          const cita: any = {
            id: row.id,
            fecha: row.fecha,
            hora: row.hora,
            motivo: row.motivo,
            estado: row.estado,
            vehiculo_id: row.vehiculo_id,
          }

          if (include.vehiculo) {
            cita.vehiculo = row.vehiculo_id
              ? {
                  id: row.vehiculo_id,
                  patente: row.vehiculo_patente,
                  marca: row.vehiculo_marca,
                  modelo: row.vehiculo_modelo,
                }
              : null

            if (include.cliente && row.cliente_id) {
              cita.vehiculo.cliente = {
                id: row.cliente_id,
                nombre: row.cliente_nombre,
                email: row.cliente_email,
                telefono: row.cliente_telefono,
              }
            }
          }

          return cita
        })
      }

      return result.rows
    },
    findUnique: async (options: any = {}) => {
      const { where, include } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para buscar una cita")
      }

      let query = "SELECT c.* FROM citas c WHERE c.id = $1"

      if (include) {
        if (include.vehiculo && include.cliente) {
          query = `
            SELECT c.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo,
                   cl.id as cliente_id, cl.nombre as cliente_nombre, cl.email as cliente_email, cl.telefono as cliente_telefono
            FROM citas c
            LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
            LEFT JOIN clientes cl ON v.cliente_id = cl.id
            WHERE c.id = $1
          `
        } else if (include.vehiculo) {
          query = `
            SELECT c.*, v.id as vehiculo_id, v.patente as vehiculo_patente, v.marca as vehiculo_marca, v.modelo as vehiculo_modelo
            FROM citas c
            LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
            WHERE c.id = $1
          `
        }
      }

      const result = await sql.query(query, [where.id])

      if (result.rows.length === 0) {
        return null
      }

      const row = result.rows[0]

      if (include) {
        const cita: any = {
          id: row.id,
          fecha: row.fecha,
          hora: row.hora,
          motivo: row.motivo,
          estado: row.estado,
          vehiculo_id: row.vehiculo_id,
        }

        if (include.vehiculo) {
          cita.vehiculo = row.vehiculo_id
            ? {
                id: row.vehiculo_id,
                patente: row.vehiculo_patente,
                marca: row.vehiculo_marca,
                modelo: row.vehiculo_modelo,
              }
            : null

          if (include.cliente && row.cliente_id) {
            cita.vehiculo.cliente = {
              id: row.cliente_id,
              nombre: row.cliente_nombre,
              email: row.cliente_email,
              telefono: row.cliente_telefono,
            }
          }
        }

        return cita
      }

      return row
    },
    create: async (options: any = {}) => {
      const { data } = options

      const fields = Object.keys(data)
      const values = Object.values(data)
      const placeholders = fields.map((_, i) => `$${i + 1}`).join(", ")

      const query = `
        INSERT INTO citas (${fields.join(", ")})
        VALUES (${placeholders})
        RETURNING *
      `

      const result = await sql.query(query, values)
      return result.rows[0]
    },
    update: async (options: any = {}) => {
      const { where, data } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para actualizar una cita")
      }

      const fields = Object.keys(data)
      const values = Object.values(data)
      const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(", ")

      const query = `
        UPDATE citas
        SET ${setClause}
        WHERE id = $${fields.length + 1}
        RETURNING *
      `

      const result = await sql.query(query, [...values, where.id])
      return result.rows[0]
    },
    delete: async (options: any = {}) => {
      const { where } = options

      if (!where || !where.id) {
        throw new Error("Se requiere un id para eliminar una cita")
      }

      const query = "DELETE FROM citas WHERE id = $1 RETURNING *"
      const result = await sql.query(query, [where.id])
      return result.rows[0]
    },
  },
  // Añadir más modelos según sea necesario
}
