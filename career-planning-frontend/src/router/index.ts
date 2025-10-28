import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import type { RouteMeta } from '@/types'

// 路由元信息扩展
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    icon?: string
    requiresAuth?: boolean
    roles?: string[]
    hidden?: boolean
    keepAlive?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: {
        title: '登录',
        requiresAuth: false,
        hidden: true
      }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/Dashboard.vue'),
      meta: {
        title: '首页',
        icon: 'House',
        requiresAuth: true
      }
    },
    {
      path: '/assessment',
      name: 'Assessment',
      component: () => import('@/views/Assessment.vue'),
      meta: {
        title: '测评中心',
        icon: 'Document',
        requiresAuth: true
      }
    },
    {
      path: '/assessment/:id',
      name: 'AssessmentDetail',
      component: () => import('@/views/AssessmentDetail.vue'),
      meta: {
        title: '测评详情',
        requiresAuth: true,
        hidden: true
      }
    },
    {
      path: '/selection',
      name: 'Selection',
      component: () => import('@/views/Selection.vue'),
      meta: {
        title: '选科指导',
        icon: 'List',
        requiresAuth: true
      }
    },
    {
      path: '/major',
      name: 'Major',
      component: () => import('@/views/Major.vue'),
      meta: {
        title: '专业探索',
        icon: 'Reading',
        requiresAuth: true
      }
    },
    {
      path: '/major/:id',
      name: 'MajorDetail',
      component: () => import('@/views/MajorDetail.vue'),
      meta: {
        title: '专业详情',
        requiresAuth: true,
        hidden: true
      }
    },
    {
      path: '/planning',
      name: 'Planning',
      component: () => import('@/views/Planning.vue'),
      meta: {
        title: '生涯规划',
        icon: 'TrendCharts',
        requiresAuth: true
      }
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('@/views/Profile.vue'),
      meta: {
        title: '个人中心',
        icon: 'User',
        requiresAuth: true
      }
    },
    {
      path: '/admin',
      name: 'Admin',
      component: () => import('@/views/Admin.vue'),
      meta: {
        title: '系统管理',
        icon: 'Setting',
        requiresAuth: true,
        roles: ['admin']
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFound.vue'),
      meta: {
        title: '页面不存在',
        requiresAuth: false,
        hidden: true
      }
    }
  ]
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 大余中学生涯规划系统`
  }
  
  // 检查是否需要认证
  if (to.meta.requiresAuth) {
    if (!userStore.isLoggedIn) {
      // 未登录，跳转到登录页
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
      return
    }
    
    // 检查token有效性
    const isValid = await userStore.checkToken()
    if (!isValid) {
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
      return
    }
    
    // 检查角色权限
    if (to.meta.roles && !to.meta.roles.includes(userStore.userRole)) {
      // 权限不足，跳转到403页面或首页
      next('/dashboard')
      return
    }
  }
  
  // 如果已登录且访问登录页，跳转到首页
  if (to.path === '/login' && userStore.isLoggedIn) {
    next('/dashboard')
    return
  }
  
  next()
})

// 路由后置守卫
router.afterEach((to, from) => {
  // 可以在这里添加页面访问统计等逻辑
  console.log(`路由跳转: ${from.path} -> ${to.path}`)
})

export default router