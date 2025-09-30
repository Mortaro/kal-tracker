const crypto = require('crypto')

const { default: context } = require('../.production/server.js')

async function createApiKey() {
  await context.start()

  const serverName = process.argv[2]
  if (!serverName) {
    console.error('Usage: npm run create-api-key "Server Name"')
    process.exit(1)
  }

  const apiKey = crypto.randomBytes(32).toString('hex')

  await context.database.collection('servers').insertOne({
    name: serverName,
    api_key: apiKey,
    created_at: new Date().toISOString(),
  })

  console.info(`Server "${serverName}" created with API key: ${apiKey}`)

  process.exit(0)
}

createApiKey()
