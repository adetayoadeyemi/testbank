// stores/counter.js
import { defineStore } from 'pinia'
import type User from '~/shared/models/User'

export const useActiveSessionStore = defineStore('active-session', {
  state: () => {
    return { 
        activeUser: null as User|null 
    }
  }
})