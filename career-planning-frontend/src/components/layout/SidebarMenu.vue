<template>
  <div class="sidebar-menu">
    <div class="sidebar-header" v-if="!collapsed">
      <div class="logo">
        <img src="/logo.png" alt="Logo" class="logo-img" />
        <span class="logo-text">生涯规划</span>
      </div>
    </div>
    
    <el-menu
      :default-active="activeMenu"
      :collapse="collapsed"
      :unique-opened="true"
      class="sidebar-menu-list"
      router
    >
      <el-menu-item index="/dashboard">
        <el-icon><House /></el-icon>
        <template #title>首页</template>
      </el-menu-item>
      
      <el-menu-item index="/assessment">
        <el-icon><Document /></el-icon>
        <template #title>测评中心</template>
      </el-menu-item>
      
      <el-menu-item index="/selection">
        <el-icon><List /></el-icon>
        <template #title>选科指导</template>
      </el-menu-item>
      
      <el-menu-item index="/major">
        <el-icon><Reading /></el-icon>
        <template #title>专业探索</template>
      </el-menu-item>
      
      <el-menu-item index="/planning">
        <el-icon><TrendCharts /></el-icon>
        <template #title>生涯规划</template>
      </el-menu-item>
      
      <el-menu-item index="/profile">
        <el-icon><User /></el-icon>
        <template #title>个人中心</template>
      </el-menu-item>
      
      <!-- 管理员菜单 -->
      <template v-if="userStore.userRole === 'admin'">
        <el-divider v-if="!collapsed" />
        <el-menu-item index="/admin">
          <el-icon><Setting /></el-icon>
          <template #title>系统管理</template>
        </el-menu-item>
      </template>
    </el-menu>
    
    <!-- 底部信息 -->
    <div class="sidebar-footer" v-if="!collapsed">
      <div class="version-info">
        <span class="version">v1.0.0</span>
        <span class="copyright">© 2024 大余中学</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'

interface Props {
  collapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false
})

const route = useRoute()
const userStore = useUserStore()

// 当前激活的菜单
const activeMenu = computed(() => {
  return route.path
})
</script>

<style scoped>
.sidebar-menu {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
}

.sidebar-header {
  padding: var(--space-4);
  border-bottom: 1px solid var(--border-primary);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.logo-img {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sidebar-menu-list {
  flex: 1;
  border-right: none;
  background: transparent;
}

.sidebar-menu-list .el-menu-item {
  height: 48px;
  line-height: 48px;
  margin: var(--space-1) var(--space-2);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.sidebar-menu-list .el-menu-item:hover {
  background: var(--bg-secondary);
  color: var(--primary-color);
}

.sidebar-menu-list .el-menu-item.is-active {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: var(--text-inverse);
}

.sidebar-menu-list .el-menu-item.is-active .el-icon {
  color: var(--text-inverse);
}

.sidebar-menu-list .el-menu-item .el-icon {
  margin-right: var(--space-3);
  font-size: 18px;
}

.sidebar-footer {
  padding: var(--space-4);
  border-top: 1px solid var(--border-primary);
  background: var(--bg-secondary);
}

.version-info {
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.version {
  display: block;
  font-weight: 500;
  margin-bottom: var(--space-1);
}

.copyright {
  display: block;
  opacity: 0.8;
}

/* 折叠状态样式 */
.sidebar-menu-list.el-menu--collapse .el-menu-item {
  text-align: center;
  padding: 0;
}

.sidebar-menu-list.el-menu--collapse .el-menu-item .el-icon {
  margin-right: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar-menu {
    width: 100%;
  }
  
  .sidebar-header {
    padding: var(--space-3);
  }
  
  .logo-text {
    font-size: 16px;
  }
}
</style>