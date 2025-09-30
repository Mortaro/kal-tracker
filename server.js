// server.js
import Nullstack from 'nullstack'

import { MongoClient } from 'mongodb'

import upsertPlayer from './endpoints/upsertPlayer'
import Application from './src/Application'

const context = Nullstack.start(Application)

upsertPlayer(context)

context.start = async function () {
  const { secrets } = context
  const databaseClient = new MongoClient(secrets.mongodbUri)
  await databaseClient.connect()
  context.database = await databaseClient.db(secrets.databaseName)
}

export default context
