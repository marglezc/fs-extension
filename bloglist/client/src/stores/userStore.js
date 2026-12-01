import { create } from 'zustand'
import loginService from '../services/login'
import blogService from '../services/blogs'
import persistentUser from '../services/persistentUser'

const initialUser = persistentUser.getUser()
if (initialUser) {
  blogService.setToken(initialUser.token)
}

const useUserStore = create((set) => ({
  user: initialUser,
  login: async (credentials) => {
    const loggedInUser = await loginService.login(credentials)
    persistentUser.saveUser(loggedInUser)
    blogService.setToken(loggedInUser.token)
    set({ user: loggedInUser })
    return loggedInUser
  },
  logout: () => {
    persistentUser.removeUser()
    blogService.setToken(null)
    set({ user: null })
  },
}))

export default useUserStore
