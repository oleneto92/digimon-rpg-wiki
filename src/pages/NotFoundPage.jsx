import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <article>
      <h1>Page not found</h1>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </article>
  )
}

export default NotFoundPage
