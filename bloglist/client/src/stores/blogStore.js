import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
  blogs: [],
  initializeBlogs: async () => {
    const blogs = await blogService.getAll()
    set({ blogs })
  },
  createBlog: async (blogObject) => {
    const createdBlog = await blogService.create(blogObject)
    set((state) => ({ blogs: state.blogs.concat(createdBlog) }))
    return createdBlog
  },
  likeBlog: async (blog) => {
    const updated = await blogService.update(blog.id, {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user?.id || blog.user,
    })
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === blog.id ? updated : b)),
    }))
    return updated
  },
  deleteBlog: async (id) => {
    await blogService.remove(id)
    set((state) => ({
      blogs: state.blogs.filter((b) => b.id !== id),
    }))
  },
  commentBlog: async (id, comment) => {
    const updated = await blogService.addComment(id, comment)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === id ? updated : b)),
    }))
    return updated
  },
}))

export default useBlogStore
