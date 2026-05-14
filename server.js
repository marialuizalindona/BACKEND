import Fastify from 'fastify'
import { Pool } from 'pg'

const sql = new Pool({
 user: "postgres",
 password: "senai",
 host: "localhost",
 port: 5432,
 database: "join" 
})
const servidor = Fastify()

servidor.listen({
 port: 3000
}).then(() => {
 console.log("Servidor rodando em http://localhost:3000")
})

servidor.get('/pedido', async (request, reply) => {
 const resultado = await sql.query('SELECT * FROM pedido')
 return resultado.rows
})

