import { useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Menu from './components/Menu'
import Notification from './components/Notification'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Users from './components/Users'
import User from './components/User'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import useBlogStore from './stores/blogStore'

const App = () => {
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs)

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

  return (
    <div className="container">
      <Menu />
      <ErrorBoundary>
        <h1>blog app</h1>
        <Notification />
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/new" element={<BlogForm />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
