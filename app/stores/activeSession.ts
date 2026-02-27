import { defineStore } from 'pinia'
import type User from '~/shared/models/User'

export const useActiveSessionStore = defineStore('active-session', {
  state: () => ({
    activeUser: null as User | null,
  }),
  actions: {
    setUser(user: User | null) {
      this.activeUser = user
    },
    logout() {
      this.activeUser = null
    },
  },
})
