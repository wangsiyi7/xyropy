<template>
  <div class="dashboard">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">
          欢迎回来，{{ userStore.userName }}！
        </h1>
        <p class="welcome-subtitle">
          今天是 {{ currentDate }}，让我们继续您的生涯规划之旅
        </p>
      </div>
      <div class="welcome-actions">
        <el-button type="primary" size="large" @click="startAssessment">
          <el-icon><Document /></el-icon>
          开始测评
        </el-button>
        <el-button size="large" @click="viewPlanning">
          <el-icon><TrendCharts /></el-icon>
          查看规划
        </el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ stats.totalAssessments }}</div>
          <div class="stat-label">已完成测评</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon><List /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ stats.totalSelections }}</div>
          <div class="stat-label">选科方案</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon><Reading /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ stats.totalMajors }}</div>
          <div class="stat-label">关注专业</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon><TrendCharts /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ stats.totalPlans }}</div>
          <div class="stat-label">生涯规划</div>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧内容 -->
      <div class="left-content">
        <!-- 最近测评 -->
        <el-card class="recent-assessments" shadow="hover">
          <template #header>
            <div class="card-header">
              <h3>最近测评</h3>
              <el-button type="text" @click="viewAllAssessments">查看全部</el-button>
            </div>
          </template>
          
          <div class="assessment-list">
            <div
              v-for="assessment in recentAssessments"
              :key="assessment.id"
              class="assessment-item"
              @click="viewAssessment(assessment.id)"
            >
              <div class="assessment-icon">
                <el-icon><Document /></el-icon>
              </div>
              <div class="assessment-content">
                <div class="assessment-title">{{ assessment.title }}</div>
                <div class="assessment-desc">{{ assessment.description }}</div>
                <div class="assessment-time">{{ formatTime(assessment.completedAt) }}</div>
              </div>
              <div class="assessment-status">
                <el-tag :type="getStatusType(assessment.status)">
                  {{ getStatusText(assessment.status) }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 选科推荐 -->
        <el-card class="selection-recommendations" shadow="hover">
          <template #header>
            <div class="card-header">
              <h3>选科推荐</h3>
              <el-button type="text" @click="viewAllSelections">查看全部</el-button>
            </div>
          </template>
          
          <div class="recommendation-list">
            <div
              v-for="recommendation in selectionRecommendations"
              :key="recommendation.id"
              class="recommendation-item"
              @click="viewRecommendation(recommendation.id)"
            >
              <div class="recommendation-content">
                <div class="recommendation-title">{{ recommendation.name }}</div>
                <div class="recommendation-subjects">
                  <el-tag
                    v-for="subject in recommendation.subjects"
                    :key="subject.id"
                    size="small"
                    class="subject-tag"
                  >
                    {{ subject.name }}
                  </el-tag>
                </div>
                <div class="recommendation-score">
                  匹配度：{{ recommendation.score }}%
                </div>
              </div>
              <div class="recommendation-actions">
                <el-button type="text" size="small">查看详情</el-button>
              </div>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 右侧内容 -->
      <div class="right-content">
        <!-- 进度概览 -->
        <el-card class="progress-overview" shadow="hover">
          <template #header>
            <h3>规划进度</h3>
          </template>
          
          <div class="progress-chart">
            <div class="progress-item">
              <div class="progress-label">兴趣测评</div>
              <el-progress :percentage="progress.interest" :color="getProgressColor(progress.interest)" />
            </div>
            <div class="progress-item">
              <div class="progress-label">能力测评</div>
              <el-progress :percentage="progress.ability" :color="getProgressColor(progress.ability)" />
            </div>
            <div class="progress-item">
              <div class="progress-label">选科确定</div>
              <el-progress :percentage="progress.selection" :color="getProgressColor(progress.selection)" />
            </div>
            <div class="progress-item">
              <div class="progress-label">专业探索</div>
              <el-progress :percentage="progress.major" :color="getProgressColor(progress.major)" />
            </div>
            <div class="progress-item">
              <div class="progress-label">生涯规划</div>
              <el-progress :percentage="progress.planning" :color="getProgressColor(progress.planning)" />
            </div>
          </div>
        </el-card>

        <!-- 快速操作 -->
        <el-card class="quick-actions" shadow="hover">
          <template #header>
            <h3>快速操作</h3>
          </template>
          
          <div class="action-grid">
            <div class="action-item" @click="startAssessment">
              <el-icon><Document /></el-icon>
              <span>开始测评</span>
            </div>
            <div class="action-item" @click="viewSelections">
              <el-icon><List /></el-icon>
              <span>选科指导</span>
            </div>
            <div class="action-item" @click="exploreMajors">
              <el-icon><Reading /></el-icon>
              <span>专业探索</span>
            </div>
            <div class="action-item" @click="createPlan">
              <el-icon><TrendCharts /></el-icon>
              <span>创建规划</span>
            </div>
          </div>
        </el-card>

        <!-- 系统通知 -->
        <el-card class="notifications" shadow="hover">
          <template #header>
            <div class="card-header">
              <h3>系统通知</h3>
              <el-button type="text" @click="viewAllNotifications">查看全部</el-button>
            </div>
          </template>
          
          <div class="notification-list">
            <div
              v-for="notification in notifications"
              :key="notification.id"
              class="notification-item"
              :class="{ unread: !notification.read }"
            >
              <div class="notification-icon">
                <el-icon><Bell /></el-icon>
              </div>
              <div class="notification-content">
                <div class="notification-title">{{ notification.title }}</div>
                <div class="notification-time">{{ formatTime(notification.createdAt) }}</div>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

const router = useRouter()
const userStore = useUserStore()

// 当前日期
const currentDate = computed(() => {
  return format(new Date(), 'yyyy年MM月dd日 EEEE', { locale: zhCN })
})

// 统计数据
const stats = ref({
  totalAssessments: 3,
  totalSelections: 5,
  totalMajors: 12,
  totalPlans: 2
})

// 进度数据
const progress = ref({
  interest: 100,
  ability: 80,
  selection: 60,
  major: 40,
  planning: 20
})

// 最近测评
const recentAssessments = ref([
  {
    id: 1,
    title: '霍兰德职业兴趣测评',
    description: '了解您的职业兴趣类型',
    status: 'completed',
    completedAt: '2024-03-01T10:30:00Z'
  },
  {
    id: 2,
    title: '多元智能测评',
    description: '评估您的各项智能水平',
    status: 'completed',
    completedAt: '2024-02-28T15:20:00Z'
  },
  {
    id: 3,
    title: 'MBTI性格测评',
    description: '探索您的性格类型特征',
    status: 'in_progress',
    completedAt: null
  }
])

// 选科推荐
const selectionRecommendations = ref([
  {
    id: 1,
    name: '物理+化学+生物',
    subjects: [
      { id: 1, name: '物理' },
      { id: 2, name: '化学' },
      { id: 3, name: '生物' }
    ],
    score: 95
  },
  {
    id: 2,
    name: '物理+化学+地理',
    subjects: [
      { id: 1, name: '物理' },
      { id: 2, name: '化学' },
      { id: 4, name: '地理' }
    ],
    score: 88
  }
])

// 通知列表
const notifications = ref([
  {
    id: 1,
    title: '测评完成提醒',
    content: '您的兴趣测评已完成，请查看测评结果',
    read: false,
    createdAt: '2024-03-01T10:30:00Z'
  },
  {
    id: 2,
    title: '选科推荐更新',
    content: '基于您的最新测评结果，系统已为您更新选科推荐',
    read: false,
    createdAt: '2024-03-01T09:15:00Z'
  },
  {
    id: 3,
    title: '生涯规划提醒',
    content: '您已有一周未更新生涯规划，建议及时更新',
    read: true,
    createdAt: '2024-02-28T16:45:00Z'
  }
])

// 格式化时间
const formatTime = (dateString: string) => {
  const date = new Date(dateString)
  return format(date, 'MM-dd HH:mm')
}

// 获取状态类型
const getStatusType = (status: string) => {
  const typeMap = {
    completed: 'success',
    in_progress: 'warning',
    pending: 'info'
  }
  return typeMap[status as keyof typeof typeMap] || 'info'
}

// 获取状态文本
const getStatusText = (status: string) => {
  const textMap = {
    completed: '已完成',
    in_progress: '进行中',
    pending: '待开始'
  }
  return textMap[status as keyof typeof textMap] || '未知'
}

// 获取进度条颜色
const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return '#4ade80'
  if (percentage >= 60) return '#fbbf24'
  if (percentage >= 40) return '#fb923c'
  return '#f87171'
}

// 快速操作
const startAssessment = () => {
  router.push('/assessment')
}

const viewPlanning = () => {
  router.push('/planning')
}

const viewAllAssessments = () => {
  router.push('/assessment')
}

const viewAssessment = (id: number) => {
  router.push(`/assessment/${id}`)
}

const viewAllSelections = () => {
  router.push('/selection')
}

const viewRecommendation = (id: number) => {
  router.push(`/selection?recommendation=${id}`)
}

const viewSelections = () => {
  router.push('/selection')
}

const exploreMajors = () => {
  router.push('/major')
}

const createPlan = () => {
  router.push('/planning')
}

const viewAllNotifications = () => {
  // 打开通知抽屉
  console.log('查看全部通知')
}

// 初始化
onMounted(() => {
  // 加载用户数据
  console.log('加载用户数据')
})
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-8) var(--space-6);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
  color: white;
}

.welcome-content {
  flex: 1;
}

.welcome-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: var(--space-2);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.welcome-subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

.welcome-actions {
  display: flex;
  gap: var(--space-4);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-6);
  margin-bottom: var(--space-6);
}

.stat-card {
  display: flex;
  align-items: center;
  padding: var(--space-6);
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: var(--space-4);
}

.stat-icon .el-icon {
  font-size: 24px;
  color: white;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.main-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-6);
}

.left-content,
.right-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.assessment-list,
.recommendation-list,
.notification-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.assessment-item,
.recommendation-item,
.notification-item {
  display: flex;
  align-items: center;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--border-primary);
}

.assessment-item:hover,
.recommendation-item:hover,
.notification-item:hover {
  background: var(--bg-secondary);
  border-color: var(--primary-color);
}

.assessment-icon,
.notification-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: var(--space-3);
}

.assessment-icon .el-icon,
.notification-icon .el-icon {
  font-size: 18px;
  color: var(--primary-color);
}

.assessment-content,
.recommendation-content,
.notification-content {
  flex: 1;
  min-width: 0;
}

.assessment-title,
.recommendation-title,
.notification-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.assessment-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: var(--space-1);
}

.assessment-time,
.notification-time {
  font-size: 12px;
  color: var(--text-disabled);
}

.recommendation-subjects {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.subject-tag {
  font-size: 12px;
}

.recommendation-score {
  font-size: 12px;
  color: var(--primary-color);
  font-weight: 500;
}

.assessment-status {
  margin-left: var(--space-3);
}

.recommendation-actions {
  margin-left: var(--space-3);
}

.progress-chart {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.progress-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.progress-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-item:hover {
  background: var(--primary-color);
  color: white;
  transform: translateY(-2px);
}

.action-item .el-icon {
  font-size: 24px;
  margin-bottom: var(--space-2);
}

.action-item span {
  font-size: 14px;
  font-weight: 500;
}

.notification-item.unread {
  background: var(--bg-secondary);
  border-left: 3px solid var(--primary-color);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
  }
  
  .welcome-section {
    flex-direction: column;
    text-align: center;
    gap: var(--space-4);
  }
  
  .welcome-actions {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .action-grid {
    grid-template-columns: 1fr;
  }
  
  .welcome-title {
    font-size: 24px;
  }
  
  .stat-number {
    font-size: 24px;
  }
}
</style>