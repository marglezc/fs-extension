import { Link } from 'react-router'

const Menu = ({ user, onLogout }) => {
  const padding = { paddingRight: 8 }

  return (
    <nav>
      <Link style={padding} to="/">
        blogs
      </Link>
      {user ? (
        <>
          <Link style={padding} to="/new">
            new blog
          </Link>
          <span>
            {user.name} logged in{' '}
            <button onClick={onLogout}>logout</button>
          </span>
        </>
      ) : (
        <Link style={padding} to="/login">
          login
        </Link>
      )}
    </nav>
  )
}

export default Menu
