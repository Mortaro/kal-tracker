import express from 'express'

export default function upsertPlayer(context) {
  context.server.post('/api/player', express.json(), async (request, response) => {
    const apiKey = request.headers['x-api-key']
    if (!apiKey) {
      return response.status(401).json({ success: false, error: 'API key missing' })
    }

    const server = await context.database.collection('servers').findOne({ api_key: apiKey })
    if (!server) {
      return response.status(403).json({ success: false, error: 'Invalid API key' })
    }

    const { name, class: klass, job, level } = request.body
    if (!name || !klass || !job || !level) {
      return response.status(400).json({ success: false, error: 'Missing player data' })
    }

    await context.database.collection('players').insertOne({
      name,
      class: klass,
      job,
      level,
      server_id: server._id,
      created_at: new Date(),
    })
    return response.json({ success: true })
  })
}
