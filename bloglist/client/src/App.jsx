import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import blogService from './services/blogs'
import loginService from './services/login'
import Menu from './components/Menu'
import Notification from './components/Notification'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'

const STORAGE_KEY = 'loggedBlogappUser'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem(STORAGE_KEY)
    if (loggedUserJSON) {
      const parsed = JSON.parse(loggedUserJSON)
      blogService.setToken(parsed.token)
      return parsed
    }
    return null
  })
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => {
      setBlogs(initialBlogs)
    })
  }, [])

  const notify = (message, type = 'info') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async (credentials) => {
    try {
      const loggedInUser = await loginService.login(credentials)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser))
      blogService.setToken(loggedInUser.token)
      setUser(loggedInUser)
      notify(`Welcome back, ${loggedInUser.name}`)
      return true
    } catch {
      notify('wrong username or password', 'error')
      return false
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    blogService.setToken(null)
    setUser(null)
  }

  const createBlog = async (blogObject) => {
    try {
      const createdBlog = await blogService.create(blogObject)
      setBlogs((prev) => prev.concat(createdBlog))
      notify(`a new blog ${createdBlog.title} by ${createdBlog.author} added`)
    } catch {
      notify('failed to create blog', 'error')
    }
  }

  const likeBlog = async (blog) => {
    const updated = await blogService.update(blog.id, {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user?.id || blog.user,
    })
    setBlogs((prev) => prev.map((b) => (b.id === blog.id ? updated : b)))
  }

  const deleteBlog = async (id) => {
    await blogService.remove(id)
    setBlogs((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <div>
      <Menu user={user} onLogout={handleLogout} />
      <ErrorBoundary>
        <h1>blog app</h1>
        <Notification notification={notification} />
        <Routes>
          <Route path="/" element={<BlogList blogs={blogs} />} />
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blogs={blogs}
                user={user}
                onLike={likeBlog}
                onDelete={deleteBlog}
              />
            }
          />
          <Route path="/new" element={<BlogForm createBlog={createBlog} />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
