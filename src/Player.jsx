import Nullstack from 'nullstack'

function formatDate(date) {
  return `${date.getUTCDate().toString().padStart(2, '0')}/${(date.getUTCMonth() + 1)
    .toString()
    .padStart(2, '0')}/${date.getUTCFullYear().toString().slice(-2)} ${date.getUTCHours()}:${date
    .getUTCMinutes()
    .toString()
    .padStart(2, '0')}`
}

class Player extends Nullstack {

  prepare({ project, page, params }) {
    page.title = `${project.name} - ${params.player} at ${params.server}`
    page.description = `History of ${params.player} at server ${params.server}.`
  }

  static async getRecords({ database, serverName, playerName }) {
    const server = await database.collection('servers').findOne({ name: serverName })
    if (!server) return []
    return database
      .collection('players')
      .find(
        { server_id: server._id, name: playerName },
        { projection: { level: 1, class: 1, job: 1, created_at: 1, _id: 0 } },
      )
      .sort({ created_at: 1 })
      .toArray()
  }

  async initiate({ params }) {
    const playerName = params.player.replace('@', '')
    this.records = await this.getRecords({ serverName: params.server, playerName })
  }

  renderRecord({ record }) {
    return (
      <tr>
        <td>{record.level}</td>
        <td>{record.class}</td>
        <td>{record.job}</td>
        <td>{formatDate(record.created_at)}</td>
      </tr>
    )
  }

  render({ params }) {
    return (
      <section>
        <h1>
          {params.server}: {params.player}
        </h1>
        <table>
          <thead>
            <tr>
              <th>Level</th>
              <th>Class</th>
              <th>Job</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {this.records?.map((record) => (
              <Record record={record} />
            ))}
          </tbody>
        </table>
      </section>
    )
  }

}

export default Player
