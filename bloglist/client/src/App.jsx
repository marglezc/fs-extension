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
import useNotificationStore from './stores/notificationStore'
import useBlogStore from './stores/blogStore'

const STORAGE_KEY = 'loggedBlogappUser'

const App = () => {
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem(STORAGE_KEY)
    if (loggedUserJSON) {
      const parsed = JSON.parse(loggedUserJSON)
      blogService.setToken(parsed.token)
      return parsed
    }
    return null
  })
  const notify = useNotificationStore((state) => state.notify)
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs)

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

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

  const likeBlog = async (blog) => {
    await blogService.update(blog.id, {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user?.id || blog.user,
    })
    await initializeBlogs()
  }

  const deleteBlog = async (id) => {
    await blogService.remove(id)
    await initializeBlogs()
  }

  return (
    <div>
      <Menu user={user} onLogout={handleLogout} />
      <ErrorBoundary>
        <h1>blog app</h1>
        <Notification />
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route
            path="/blogs/:id"
            element={
              <Blog user={user} onLike={likeBlog} onDelete={deleteBlog} />
            }
          />
          <Route path="/new" element={<BlogForm />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
