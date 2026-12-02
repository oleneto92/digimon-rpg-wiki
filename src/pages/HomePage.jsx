import { Link } from 'react-router'

function HomePage() {
  return (
    <article>
      <h1>Digimon RPG Wiki</h1>
      <p>Community guides and tools for Digimon RPG players.</p>
      <ul>
        <li>
          <Link to="/dungeons">Dungeons</Link>: entry requirements, bosses,
          rewards and floors for every dungeon.
        </li>
        <li>
          <Link to="/water-space">Water Space today</Link>: today&apos;s cave
          route and Sea A locations.
        </li>
      </ul>
    </article>
  )
}

export default HomePage
