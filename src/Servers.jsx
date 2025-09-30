import Nullstack from 'nullstack'

class Servers extends Nullstack {

  prepare({ project, page }) {
    page.title = project.name
    page.description = 'An universal progress tracker for all servers to prevent corruption.'
  }

  static async getServers({ database }) {
    return database
      .collection('servers')
      .find({}, { projection: { name: 1 } })
      .sort({ name: 1 })
      .toArray()
  }

  async initiate() {
    this.servers = await this.getServers()
  }

  renderServer({ server }) {
    return (
      <tr>
        <td>
          <a href={`/${server.name}`}>{server.name}</a>
        </td>
      </tr>
    )
  }

  render({ params }) {
    return (
      <section>
        <h1>{params.server}</h1>
        <table>
          <thead>
            <tr>
              <th>Server Name</th>
            </tr>
          </thead>
          <tbody>
            {this.servers?.map((server) => (
              <Server server={server} />
            ))}
          </tbody>
        </table>
      </section>
    )
  }

}

export default Servers
