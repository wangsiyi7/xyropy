# 前端开发指南

## 1. 环境准备

### 1.1 开发环境要求
- **Node.js**: >= 16.0.0
- **npm**: >= 8.0.0 或 **yarn**: >= 1.22.0
- **Git**: >= 2.30.0
- **IDE**: VS Code (推荐) 或 WebStorm

### 1.2 推荐VS Code插件
```json
{
  "recommendations": [
    "Vue.volar",
    "Vue.vscode-typescript-vue-plugin",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### 1.3 全局工具安装
```bash
# 安装Vue CLI
npm install -g @vue/cli

# 安装Vite
npm install -g create-vite

# 安装TypeScript
npm install -g typescript

# 安装ESLint
npm install -g eslint
```

## 2. 项目初始化

### 2.1 创建项目
```bash
# 使用Vite创建Vue3项目
npm create vue@latest career-planning-system

# 进入项目目录
cd career-planning-system

# 安装依赖
npm install
```

### 2.2 项目结构
```
src/
├── assets/                 # 静态资源
│   ├── images/            # 图片资源
│   ├── icons/             # 图标资源
│   └── styles/            # 样式文件
├── components/            # 公共组件
│   ├── common/            # 通用组件
│   ├── layout/            # 布局组件
│   └── business/          # 业务组件
├── views/                 # 页面组件
│   ├── dashboard/         # 首页
│   ├── assessment/        # 测评中心
│   ├── selection/         # 选科指导
│   ├── major/             # 专业探索
│   ├── planning/          # 生涯规划
│   └── profile/           # 个人中心
├── router/                # 路由配置
├── store/                 # 状态管理
├── api/                   # API接口
├── utils/                 # 工具函数
├── types/                 # TypeScript类型定义
├── constants/             # 常量定义
├── hooks/                 # 组合式函数
└── App.vue               # 根组件
```

### 2.3 依赖安装
```bash
# 核心依赖
npm install vue@3 vue-router@4 pinia

# UI组件库
npm install element-plus @element-plus/icons-vue

# 开发工具
npm install -D typescript @types/node
npm install -D vite @vitejs/plugin-vue
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D prettier eslint-config-prettier eslint-plugin-prettier
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin

# 工具库
npm install axios dayjs lodash-es
npm install -D @types/lodash-es

# 图表库
npm install echarts vue-echarts

# 其他工具
npm install nprogress js-cookie
npm install -D @types/js-cookie
```

## 3. 配置文件

### 3.1 Vite配置 (vite.config.ts)
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@views': resolve(__dirname, 'src/views'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@api': resolve(__dirname, 'src/api'),
      '@types': resolve(__dirname, 'src/types'),
      '@assets': resolve(__dirname, 'src/assets')
    }
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]'
      }
    }
  }
})
```

### 3.2 TypeScript配置 (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@views/*": ["src/views/*"],
      "@utils/*": ["src/utils/*"],
      "@api/*": ["src/api/*"],
      "@types/*": ["src/types/*"],
      "@assets/*": ["src/assets/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 3.3 ESLint配置 (.eslintrc.js)
```javascript
module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es2021: true
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/typescript/recommended',
    'prettier'
  ],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module'
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    'vue/multi-word-component-names': 'off'
  }
}
```

### 3.4 Prettier配置 (.prettierrc)
```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "none",
  "printWidth": 100,
  "endOfLine": "lf",
  "arrowParens": "avoid"
}
```

## 4. 项目启动

### 4.1 开发环境启动
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问地址
# http://localhost:3000
```

### 4.2 构建和部署
```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 5. 开发规范

### 5.1 命名规范

#### 5.1.1 文件命名
- 组件文件：PascalCase (UserProfile.vue)
- 页面文件：PascalCase (Dashboard.vue)
- 工具文件：camelCase (formatDate.ts)
- 常量文件：UPPER_SNAKE_CASE (API_ENDPOINTS.ts)

#### 5.1.2 变量命名
- 变量：camelCase (userName, isVisible)
- 常量：UPPER_SNAKE_CASE (API_BASE_URL)
- 组件：PascalCase (UserCard, DataTable)
- 函数：camelCase (getUserInfo, handleClick)

### 5.2 组件开发规范

#### 5.2.1 组件结构
```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup lang="ts">
// 导入
import { ref, computed, onMounted } from 'vue'
import type { ComponentProps } from '@/types'

// 接口定义
interface Props {
  title: string
  visible?: boolean
}

// Props定义
const props = withDefaults(defineProps<Props>(), {
  visible: false
})

// Emits定义
const emit = defineEmits<{
  close: []
  confirm: [value: string]
}>()

// 响应式数据
const loading = ref(false)
const data = ref([])

// 计算属性
const computedValue = computed(() => {
  return props.title.toUpperCase()
})

// 方法
const handleClick = () => {
  emit('confirm', 'value')
}

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style scoped>
/* 样式内容 */
</style>
```

#### 5.2.2 组件文档
```vue
<template>
  <!-- 组件使用示例 -->
</template>

<script setup lang="ts">
/**
 * 用户卡片组件
 * @description 显示用户基本信息和操作按钮
 * @author 开发者姓名
 * @date 2024-03-01
 */
</script>
```

### 5.3 API调用规范

#### 5.3.1 API服务封装
```typescript
// api/user.ts
import request from '@/utils/request'
import type { User, LoginParams, LoginResponse } from '@/types/user'

export const userApi = {
  // 用户登录
  login: (params: LoginParams): Promise<LoginResponse> => {
    return request.post('/api/user/login', params)
  },

  // 获取用户信息
  getUserInfo: (): Promise<User> => {
    return request.get('/api/user/profile')
  },

  // 更新用户信息
  updateUserInfo: (data: Partial<User>): Promise<User> => {
    return request.put('/api/user/profile', data)
  }
}
```

#### 5.3.2 请求拦截器
```typescript
// utils/request.ts
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/user'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      // 处理未授权
      const userStore = useUserStore()
      userStore.logout()
    }
    ElMessage.error(error.message || '请求失败')
    return Promise.reject(error)
  }
)

export default request
```

### 5.4 状态管理规范

#### 5.4.1 Store定义
```typescript
// store/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types/user'
import { userApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  // 状态
  const user = ref<User | null>(null)
  const token = ref<string>('')

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || 'student')

  // 方法
  const login = async (params: LoginParams) => {
    try {
      const response = await userApi.login(params)
      token.value = response.token
      user.value = response.user
      return response
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    user.value = null
    token.value = ''
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user.value) return
    const updatedUser = await userApi.updateUserInfo(data)
    user.value = { ...user.value, ...updatedUser }
  }

  return {
    user,
    token,
    isLoggedIn,
    userRole,
    login,
    logout,
    updateProfile
  }
})
```

## 6. 测试规范

### 6.1 单元测试
```typescript
// tests/components/UserCard.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import UserCard from '@/components/UserCard.vue'

describe('UserCard', () => {
  it('renders user information correctly', () => {
    const user = {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com'
    }

    const wrapper = mount(UserCard, {
      props: { user }
    })

    expect(wrapper.text()).toContain('张三')
    expect(wrapper.text()).toContain('zhangsan@example.com')
  })
})
```

### 6.2 E2E测试
```typescript
// tests/e2e/login.spec.ts
import { test, expect } from '@playwright/test'

test('user can login successfully', async ({ page }) => {
  await page.goto('/login')
  
  await page.fill('[data-testid="username"]', 'testuser')
  await page.fill('[data-testid="password"]', 'password123')
  await page.click('[data-testid="login-button"]')
  
  await expect(page).toHaveURL('/dashboard')
  await expect(page.locator('[data-testid="user-menu"]')).toBeVisible()
})
```

## 7. 性能优化

### 7.1 代码分割
```typescript
// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/views/Dashboard.vue')
    },
    {
      path: '/assessment',
      component: () => import('@/views/Assessment.vue')
    }
  ]
})

export default router
```

### 7.2 懒加载
```vue
<template>
  <div>
    <Suspense>
      <template #default>
        <AsyncComponent />
      </template>
      <template #fallback>
        <div>加载中...</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent(() => import('./HeavyComponent.vue'))
</script>
```

## 8. 部署配置

### 8.1 环境变量
```bash
# .env.development
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_TITLE=生涯规划系统(开发)

# .env.production
VITE_API_BASE_URL=https://api.career-planning.com
VITE_APP_TITLE=大余中学生涯规划系统
```

### 8.2 Docker配置
```dockerfile
# Dockerfile
FROM node:16-alpine as build-stage

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:stable-alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

**文档版本**：V1.0  
**最后更新**：2024年3月  
**维护人员**：前端开发组