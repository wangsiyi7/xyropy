import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, UserRole, SubRole } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

interface AuthActions {
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  register: (email: string, password: string, role: UserRole, subRole?: SubRole) => Promise<void>
  updateProfile: (profile: Partial<User['profile']>) => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      // 状态
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // 动作
      setUser: (user) => {
        set({ 
          user, 
          isAuthenticated: !!user,
          error: null 
        })
      },

      setLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error }),

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          // TODO: 实现Supabase登录逻辑
          console.log('登录:', email, password)
          // 模拟登录成功
          const mockUser: User = {
            id: '1',
            email,
            role: UserRole.STUDENT,
            subRole: SubRole.FRESHMAN,
            profile: {
              name: '测试学生',
              permissions: ['read:profile', 'update:profile']
            },
            createdAt: new Date(),
            updatedAt: new Date()
          }
          set({ 
            user: mockUser, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : '登录失败',
            isLoading: false 
          })
        }
      },

      logout: async () => {
        set({ isLoading: true })
        try {
          // TODO: 实现Supabase登出逻辑
          console.log('登出')
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : '登出失败',
            isLoading: false 
          })
        }
      },

      register: async (email, password, role, subRole) => {
        set({ isLoading: true, error: null })
        try {
          // TODO: 实现Supabase注册逻辑
          console.log('注册:', email, role, subRole)
          // 模拟注册成功
          const mockUser: User = {
            id: '1',
            email,
            role,
            subRole,
            profile: {
              name: '新用户',
              permissions: ['read:profile']
            },
            createdAt: new Date(),
            updatedAt: new Date()
          }
          set({ 
            user: mockUser, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : '注册失败',
            isLoading: false 
          })
        }
      },

      updateProfile: async (profile) => {
        const { user } = get()
        if (!user) return

        set({ isLoading: true, error: null })
        try {
          // TODO: 实现Supabase更新档案逻辑
          console.log('更新档案:', profile)
          const updatedUser = {
            ...user,
            profile: { ...user.profile, ...profile },
            updatedAt: new Date()
          }
          set({ 
            user: updatedUser, 
            isLoading: false 
          })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : '更新失败',
            isLoading: false 
          })
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
)