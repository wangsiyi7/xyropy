<template>
  <div class="app-layout">
    <!-- 顶部导航栏 -->
    <header class="app-header">
      <div class="header-left">
        <el-button
          type="text"
          class="sidebar-toggle"
          @click="toggleSidebar"
        >
          <el-icon><Menu /></el-icon>
        </el-button>
        <h1 class="app-title">大余中学生涯规划系统</h1>
      </div>
      <div class="header-right">
        <!-- 通知中心 -->
        <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="notification-badge">
          <el-button type="text" @click="showNotifications">
            <el-icon><Bell /></el-icon>
          </el-button>
        </el-badge>
        
        <!-- 用户菜单 -->
        <el-dropdown @command="handleUserCommand">
          <div class="user-info">
            <el-avatar :src="userStore.userAvatar" :size="32">
              {{ userStore.userName?.charAt(0) }}
            </el-avatar>
            <span class="user-name">{{ userStore.userName }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                个人设置
              </el-dropdown-item>
              <el-dropdown-item command="help">
                <el-icon><QuestionFilled /></el-icon>
                帮助中心
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>

    <div class="app-body">
      <!-- 侧边导航 -->
      <aside class="app-sidebar" :class="{ collapsed: sidebarCollapsed }">
        <SidebarMenu :collapsed="sidebarCollapsed" />
      </aside>

      <!-- 主内容区 -->
      <main class="app-main">
        <div class="main-content">
          <router-view v-slot="{ Component, route }">
            <transition name="fade" mode="out-in">
              <keep-alive :include="cachedViews">
                <component :is="Component" :key="route.fullPath" />
              </keep-alive>
            </transition>
          </router-view>
        </div>
      </main>
    </div>

    <!-- 通知抽屉 -->
    <el-drawer
      v-model="notificationVisible"
      title="通知中心"
      direction="rtl"
      size="400px"
    >
      <NotificationList />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'
import SidebarMenu from './SidebarMenu.vue'
import NotificationList from './NotificationList.vue'

const router = useRouter()
const userStore = useUserStore()

// 侧边栏状态
const sidebarCollapsed = ref(false)

// 通知相关
const notificationVisible = ref(false)
const unreadCount = ref(3) // 模拟未读通知数量

// 缓存的视图
const cachedViews = computed(() => {
  // 可以根据路由meta配置动态计算需要缓存的组件
  return ['Dashboard', 'Assessment', 'Selection', 'Major', 'Planning']
})

// 切换侧边栏
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

// 显示通知
const showNotifications = () => {
  notificationVisible.value = true
}

// 处理用户菜单命令
const handleUserCommand = async (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'help':
      // 打开帮助中心
      window.open('/help', '_blank')
      break
    case 'logout':
      try {
        await ElMessageBox.confirm(
          '确定要退出登录吗？',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        )
        userStore.logout()
        router.push('/login')
        ElMessage.success('已退出登录')
      } catch {
        // 用户取消
      }
      break
  }
}
</script>

<style scoped>
.app-layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main";
  grid-template-columns: 250px 1fr;
  grid-template-rows: 60px 1fr;
  height: 100vh;
  background: var(--bg-secondary);
}

.app-header {
  grid-area: header;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-primary);
  box-shadow: var(--shadow-sm);
  z-index: 1000;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.sidebar-toggle {
  display: none;
  font-size: 18px;
}

.app-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.notification-badge {
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
}

.user-info:hover {
  background: var(--bg-secondary);
}

.user-name {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.app-body {
  grid-area: sidebar / main;
  display: grid;
  grid-template-columns: 250px 1fr;
  height: calc(100vh - 60px);
}

.app-sidebar {
  grid-column: 1;
  background: var(--bg-primary);
  border-right: 1px solid var(--border-primary);
  overflow-y: auto;
  transition: all 0.3s ease;
}

.app-sidebar.collapsed {
  grid-column: 1;
  width: 60px;
}

.app-main {
  grid-column: 2;
  overflow: hidden;
}

.main-content {
  height: 100%;
  overflow-y: auto;
  padding: var(--space-6);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .app-layout {
    grid-template-columns: 200px 1fr;
  }
  
  .app-body {
    grid-template-columns: 200px 1fr;
  }
  
  .app-sidebar.collapsed {
    width: 60px;
  }
}

@media (max-width: 768px) {
  .app-layout {
    grid-template-areas:
      "header"
      "main";
    grid-template-columns: 1fr;
  }
  
  .app-body {
    grid-template-columns: 1fr;
  }
  
  .sidebar-toggle {
    display: block;
  }
  
  .app-sidebar {
    position: fixed;
    top: 60px;
    left: 0;
    height: calc(100vh - 60px);
    z-index: 999;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .app-sidebar:not(.collapsed) {
    transform: translateX(0);
  }
  
  .app-main {
    grid-column: 1;
  }
  
  .main-content {
    padding: var(--space-4);
  }
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>