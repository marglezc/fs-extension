import { useEffect } from 'react'
import { useParams } from 'react-router'
import useUsersStore from '../stores/usersStore'
import NotFound from './NotFound'

const User = () => {
  const { id } = useParams()
  const users = useUsersStore((state) => state.users)
  const fetchUsers = useUsersStore((state) => state.fetchUsers)

  useEffect(() => {
    if (users.length === 0) {
      fetchUsers()
    }
  }, [users.length, fetchUsers])

  const user = users.find((u) => u.id === id)

  if (users.length === 0) {
    return null
  }

  if (!user) {
    return <NotFound />
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default User
