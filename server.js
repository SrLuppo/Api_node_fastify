// Forma tradicional de criar um servidor HTTP no Node.js
// import { createServer } from 'node:http'

// const server = createServer((request, response) => {
//     // console.log('oi')
//     response.write('dfasdf ')

//     return response.end()
// })

// server.listen(3333)


import fastify from 'fastify'
import { DatabasePostgres } from './database-postgres.js'

const server = fastify()
const database = new DatabasePostgres()


server.post('/videos', async (request, reply) => {

  const { title, description, duration } = request.body

  const created = await database.create({
     title,
     description,
     duration 
    })

  return reply.status(201).send(created)
})

server.get('/videos', async (request) => {

  const search = request.query.search

  const videos = await database.list(search)
  
  return videos
})

server.put('/videos/:id', async (request, reply) => {
  const videoId = request.params.id
  const { title, description, duration } = request.body

  await database.update(videoId, { title, description, duration })
  return reply.status(204).send()
})

server.delete('/videos/:id', async (request, reply) => {
  const videoId = request.params.id

  await database.delete(videoId)
  return reply.status(204).send()
})

server.listen({
    host : '0.0.0.0',
    port: process.env.PORT ?? 3333,
})


