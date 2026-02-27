import { useActiveSessionStore } from '~/stores/activeSession'

export default defineNuxtRouteMiddleware(() => {
  console.log("hello me")
  const activeSessionStore = useActiveSessionStore()
  if (activeSessionStore.activeUser == null) {
    return navigateTo('/login')
  }
})
