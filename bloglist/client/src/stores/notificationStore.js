import { create } from 'zustand'

const useNotificationStore = create((set, get) => ({
  notification: null,
  timeoutId: null,
  notify: (message, type = 'info') => {
    const prevTimeout = get().timeoutId
    if (prevTimeout) {
      clearTimeout(prevTimeout)
    }

    const timeoutId = setTimeout(() => {
      set({ notification: null, timeoutId: null })
    }, 5000)

    set({ notification: { message, type }, timeoutId })
  },
  clear: () => {
    const prevTimeout = get().timeoutId
    if (prevTimeout) {
      clearTimeout(prevTimeout)
    }
    set({ notification: null, timeoutId: null })
  },
}))

export default useNotificationStore
