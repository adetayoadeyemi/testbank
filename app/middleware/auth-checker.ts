import { useActiveSessionStore } from "~/store/activeSession"


export default defineNuxtRouteMiddleware((to, from) => {
  console.log("hello me")
  const activeSessionStore = useActiveSessionStore()
  if(activeSessionStore.activeUser == null)return navigateTo("/login")
})
