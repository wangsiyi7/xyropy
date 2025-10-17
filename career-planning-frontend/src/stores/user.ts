import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { http } from '@/utils/request'
import type { User, LoginParams, LoginResponse } from '@/types'

export const useUserStore = defineStore('user', () => {
  // 状态
  const user = ref<User | null>(null)
  const token = ref<string>('')
  const loading = ref(false)

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || 'student')
  const userName = computed(() => user.value?.name || '')
  const userAvatar = computed(() => user.value?.avatar || '')

  // 从本地存储恢复状态
  const initFromStorage = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken) {
      token.value = storedToken
    }
    
    if (storedUser) {
      try {
        user.value = JSON.parse(storedUser)
    } catch {
      console.error('解析用户信息失败')
      localStorage.removeItem('user')
    }
    }
  }

  // 保存到本地存储
  const saveToStorage = () => {
    if (token.value) {
      localStorage.setItem('token', token.value)
    }
    
    if (user.value) {
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  // 清除本地存储
  const clearStorage = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // 登录
  const login = async (params: LoginParams): Promise<LoginResponse> => {
    loading.value = true
    
    try {
      const response = await http.post<LoginResponse>('/auth/login', params)
      
      token.value = response.token
      user.value = response.user
      
      saveToStorage()
      
      return response
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // 登出
  const logout = () => {
    user.value = null
    token.value = ''
    clearStorage()
  }

  // 获取用户信息
  const getUserInfo = async (): Promise<User> => {
    loading.value = true
    
    try {
      const response = await http.get<User>('/user/profile')
      user.value = response
      saveToStorage()
      return response
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // 更新用户信息
  const updateProfile = async (data: Partial<User>): Promise<User> => {
    loading.value = true
    
    try {
      const response = await http.put<User>('/user/profile', data)
      user.value = { ...user.value, ...response }
      saveToStorage()
      return response
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // 修改密码
  const changePassword = async (oldPassword: string, newPassword: string): Promise<void> => {
    loading.value = true
    
    try {
      await http.post('/user/change-password', {
        oldPassword,
        newPassword
      })
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // 上传头像
  const uploadAvatar = async (file: File): Promise<string> => {
    loading.value = true
    
    try {
      const response = await http.upload<string>('/user/avatar', file)
      
      if (user.value) {
        user.value.avatar = response
        saveToStorage()
      }
      
      return response
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // 检查token有效性
  const checkToken = async (): Promise<boolean> => {
    if (!token.value) {
      return false
    }
    
    try {
      await http.get('/auth/verify')
      return true
    } catch (error) {
      logout()
      return false
    }
  }

  // 初始化
  initFromStorage()

  return {
    // 状态
    user,
    token,
    loading,
    
    // 计算属性
    isLoggedIn,
    userRole,
    userName,
    userAvatar,
    
    // 方法
    login,
    logout,
    getUserInfo,
    updateProfile,
    changePassword,
    uploadAvatar,
    checkToken
  }
})