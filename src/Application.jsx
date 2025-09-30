import Nullstack from 'nullstack'

import Player from './Player'
import Ranking from './Ranking'
import Servers from './Servers'
// import '../tailwind.css'

class Application extends Nullstack {

  prepare({ page }) {
    page.locale = 'en-US'
  }

  renderHead() {
    return (
      <head>
        <link href="https://fonts.gstatic.com" rel="preconnect" />
        <link href="https://fonts.googleapis.com/css2?family=Crete+Round&family=Roboto&display=swap" rel="stylesheet" />
      </head>
    )
  }

  render() {
    return (
      <body class="bg-gray-900 text-white font-roboto">
        <Head />
        <Servers route="/" persistent />
        <Ranking route="/:server" />
        <Player route="/:server/:player" />
      </body>
    )
  }

}

export default Application
