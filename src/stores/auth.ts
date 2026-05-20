import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginApi, logout as logoutApi, getProfile } from '@/api/auth'
import type { LoginReq, ProfileResp } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const expiresIn = ref<number>(Number(localStorage.getItem('expiresIn')) || 0)
  const user = ref<ProfileResp | null>(null)

  const isAuthenticated = computed(() => !!accessToken.value)

  function setTokens(token: string, refresh: string, expires: number) {
    accessToken.value = token
    refreshToken.value = refresh
    expiresIn.value = expires
    localStorage.setItem('accessToken', token)
    localStorage.setItem('refreshToken', refresh)
    localStorage.setItem('expiresIn', String(expires))
  }

  async function login(loginData: LoginReq) {
    const response = await loginApi(loginData)
    const { accessToken: token, refreshToken: refresh, expiresIn: expires } = response.data
    setTokens(token, refresh, expires)
    await fetchProfile()
  }

  async function fetchProfile() {
    if (!accessToken.value) return
    try {
      const response = await getProfile(0)
      user.value = response.data
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    }
  }

  async function logout() {
    try {
      if (accessToken.value) {
        await logoutApi({ token: accessToken.value })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      clearAuth()
    }
  }

  function clearAuth() {
    accessToken.value = null
    refreshToken.value = null
    expiresIn.value = 0
    user.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('expiresIn')
  }

  return {
    accessToken,
    refreshToken,
    expiresIn,
    user,
    isAuthenticated,
    setTokens,
    login,
    logout,
    fetchProfile,
    clearAuth,
  }
})
