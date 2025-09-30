import Nullstack from 'nullstack'

class Ranking extends Nullstack {

  prepare({ project, page, params }) {
    page.title = `${project.name} - ${params.server}`
    page.description = `Ranking of players for server ${params.server}.`
  }

  static async getPlayers({ database, serverName }) {
    const server = await database.collection('servers').findOne({ name: serverName })
    if (!server) return []
    return database
      .collection('players')
      .aggregate([
        { $match: { server_id: server._id } },
        { $sort: { name: 1, created_at: -1 } },
        {
          $group: {
            _id: '$name',
            name: { $first: '$name' },
            level: { $first: '$level' },
            class: { $first: '$class' },
            job: { $first: '$job' },
          },
        },
        { $sort: { level: -1, name: 1 } },
        { $limit: 150 },
        {
          $project: {
            _id: 0,
            name: 1,
            level: 1,
            class: 1,
            job: 1,
          },
        },
      ])
      .toArray()
  }

  async initiate({ params }) {
    this.players = await this.getPlayers({ serverName: params.server })
  }

  renderPlayer({ params, position, player }) {
    return (
      <tr>
        <td>{position}</td>
        <td>
          <a href={`/${params.server}/${player.name}`}>{player.name}</a>
        </td>
        <td>{player.level}</td>
        <td>{player.class}</td>
        <td>{player.job}</td>
      </tr>
    )
  }

  render({ params }) {
    return (
      <section>
        <h1>{params.name}</h1>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Level</th>
              <th>Class</th>
              <th>Job</th>
            </tr>
          </thead>
          <tbody>
            {this.players?.map((player, index) => (
              <Player position={index + 1} player={player} />
            ))}
          </tbody>
        </table>
      </section>
    )
  }

}

export default Ranking
