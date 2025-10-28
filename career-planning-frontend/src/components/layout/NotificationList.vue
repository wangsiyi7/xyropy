<template>
  <div class="notification-list">
    <div class="notification-header">
      <el-button type="text" @click="markAllRead" :disabled="unreadCount === 0">
        全部标记为已读
      </el-button>
    </div>
    
    <div class="notification-content">
      <el-scrollbar height="400px">
        <div v-if="notifications.length === 0" class="empty-state">
          <el-empty description="暂无通知" />
        </div>
        
        <div v-else class="notification-items">
          <div
            v-for="notification in notifications"
            :key="notification.id"
            class="notification-item"
            :class="{ unread: !notification.read }"
            @click="markAsRead(notification.id)"
          >
            <div class="notification-icon">
              <el-icon :class="getNotificationIcon(notification.type)">
                <component :is="getNotificationIcon(notification.type)" />
              </el-icon>
            </div>
            
            <div class="notification-content">
              <div class="notification-title">{{ notification.title }}</div>
              <div class="notification-desc">{{ notification.content }}</div>
              <div class="notification-time">
                {{ formatTime(notification.createdAt) }}
              </div>
            </div>
            
            <div class="notification-actions">
              <el-button
                v-if="!notification.read"
                type="text"
                size="small"
                @click.stop="markAsRead(notification.id)"
              >
                标记已读
              </el-button>
              <el-button
                type="text"
                size="small"
                @click.stop="deleteNotification(notification.id)"
              >
                删除
              </el-button>
            </div>
          </div>
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled, SuccessFilled, WarningFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import type { Notification } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { zhCN } from 'date-fns/locale'

// 模拟通知数据
const notifications = ref<Notification[]>([
  {
    id: 1,
    title: '测评完成提醒',
    content: '您的兴趣测评已完成，请查看测评结果',
    type: 'success',
    read: false,
    createdAt: '2024-03-01T10:30:00Z'
  },
  {
    id: 2,
    title: '选科推荐更新',
    content: '基于您的最新测评结果，系统已为您更新选科推荐',
    type: 'info',
    read: false,
    createdAt: '2024-03-01T09:15:00Z'
  },
  {
    id: 3,
    title: '生涯规划提醒',
    content: '您已有一周未更新生涯规划，建议及时更新',
    type: 'warning',
    read: true,
    createdAt: '2024-02-28T16:45:00Z'
  },
  {
    id: 4,
    title: '系统维护通知',
    content: '系统将于今晚22:00-24:00进行维护，期间可能无法正常使用',
    type: 'error',
    read: true,
    createdAt: '2024-02-28T14:20:00Z'
  }
])

// 未读通知数量
const unreadCount = computed(() => {
  return notifications.value.filter(n => !n.read).length
})

// 获取通知图标
const getNotificationIcon = (type: string) => {
  const iconMap = {
    info: InfoFilled,
    success: SuccessFilled,
    warning: WarningFilled,
    error: CircleCloseFilled
  }
  return iconMap[type as keyof typeof iconMap] || InfoFilled
}

// 格式化时间
const formatTime = (dateString: string) => {
  const date = new Date(dateString)
  return formatDistanceToNow(date, { 
    addSuffix: true, 
    locale: zhCN 
  })
}

// 标记为已读
const markAsRead = (id: number) => {
  const notification = notifications.value.find(n => n.id === id)
  if (notification && !notification.read) {
    notification.read = true
    ElMessage.success('已标记为已读')
  }
}

// 全部标记为已读
const markAllRead = () => {
  notifications.value.forEach(n => {
    n.read = true
  })
  ElMessage.success('已全部标记为已读')
}

// 删除通知
const deleteNotification = (id: number) => {
  const index = notifications.value.findIndex(n => n.id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
    ElMessage.success('已删除通知')
  }
}
</script>

<style scoped>
.notification-list {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.notification-header {
  padding: var(--space-4);
  border-bottom: 1px solid var(--border-primary);
  text-align: right;
}

.notification-content {
  flex: 1;
  overflow: hidden;
}

.notification-items {
  padding: var(--space-2);
}

.notification-item {
  display: flex;
  align-items: flex-start;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.notification-item:hover {
  background: var(--bg-secondary);
}

.notification-item.unread {
  background: var(--bg-secondary);
  border-left-color: var(--primary-color);
}

.notification-icon {
  margin-right: var(--space-3);
  margin-top: var(--space-1);
}

.notification-icon .el-icon {
  font-size: 20px;
}

.notification-icon .info {
  color: var(--info-color);
}

.notification-icon .success {
  color: var(--success-color);
}

.notification-icon .warning {
  color: var(--warning-color);
}

.notification-icon .error {
  color: var(--error-color);
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
  line-height: 1.4;
}

.notification-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: var(--space-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notification-time {
  font-size: 12px;
  color: var(--text-disabled);
}

.notification-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-left: var(--space-2);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.notification-item:hover .notification-actions {
  opacity: 1;
}

.empty-state {
  padding: var(--space-8) var(--space-4);
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .notification-item {
    padding: var(--space-3);
  }
  
  .notification-actions {
    opacity: 1;
  }
}
</style>