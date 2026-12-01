import { useParams, useNavigate } from 'react-router'
import NotFound from './NotFound'
import useBlogStore from '../stores/blogStore'
import useUserStore from '../stores/userStore'

const Blog = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useUserStore((state) => state.user)
  const blogs = useBlogStore((state) => state.blogs)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const deleteBlog = useBlogStore((state) => state.deleteBlog)
  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <NotFound />
  }

  const canDelete = user && blog.user && user.username === blog.user.username

  const handleDelete = async () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await deleteBlog(blog.id)
      navigate('/')
    }
  }

  return (
    <div>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        {blog.likes} likes <button onClick={() => likeBlog(blog)}>like</button>
      </div>
      <div>added by {blog.user.name}</div>
      {canDelete && (
        <div>
          <button onClick={handleDelete}>remove</button>
        </div>
      )}
      <h3>comments</h3>
      <ul>
        {(blog.comments || []).map((comment, index) => (
          <li key={index}>{comment}</li>
        ))}
      </ul>
    </div>
  )
}

export default Blog
