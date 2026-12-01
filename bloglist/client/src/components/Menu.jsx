import { Link } from 'react-router'
import useUserStore from '../stores/userStore'

const Menu = () => {
  const user = useUserStore((state) => state.user)
  const logout = useUserStore((state) => state.logout)
  const padding = { paddingRight: 8 }

  return (
    <nav>
      <Link style={padding} to="/">
        blogs
      </Link>
      <Link style={padding} to="/users">
        users
      </Link>
      {user ? (
        <>
          <Link style={padding} to="/new">
            new blog
          </Link>
          <span>
            {user.name} logged in <button onClick={logout}>logout</button>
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
