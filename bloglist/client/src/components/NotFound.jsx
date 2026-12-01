import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to blogs</Link>
    </div>
  )
}

export default NotFound
