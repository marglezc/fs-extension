import { create } from 'zustand'
import usersService from '../services/users'

const useUsersStore = create((set) => ({
  users: [],
  fetchUsers: async () => {
    const users = await usersService.getAll()
    set({ users })
  },
}))

export default useUsersStore
