<template>
  <div class="assessment-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">测评中心</h1>
        <p class="page-subtitle">通过科学测评，了解自己的兴趣、能力和性格特征</p>
      </div>
      <div class="header-actions">
        <el-button type="primary" size="large" @click="startNewAssessment">
          <el-icon><Plus /></el-icon>
          开始新测评
        </el-button>
      </div>
    </div>

    <!-- 测评分类 -->
    <div class="assessment-categories">
      <div class="category-tabs">
        <div
          v-for="category in categories"
          :key="category.key"
          class="category-tab"
          :class="{ active: activeCategory === category.key }"
          @click="activeCategory = category.key"
        >
          <el-icon><component :is="category.icon" /></el-icon>
          <span>{{ category.name }}</span>
        </div>
      </div>
    </div>

    <!-- 测评列表 -->
    <div class="assessment-content">
      <div class="assessment-grid">
        <div
          v-for="assessment in filteredAssessments"
          :key="assessment.id"
          class="assessment-card"
          @click="viewAssessment(assessment.id)"
        >
          <div class="card-header">
            <div class="assessment-icon">
              <el-icon><component :is="getCategoryIcon(assessment.type)" /></el-icon>
            </div>
            <div class="assessment-status">
              <el-tag :type="getStatusType(assessment.status)">
                {{ getStatusText(assessment.status) }}
              </el-tag>
            </div>
          </div>
          
          <div class="card-content">
            <h3 class="assessment-title">{{ assessment.title }}</h3>
            <p class="assessment-description">{{ assessment.description }}</p>
            
            <div class="assessment-meta">
              <div class="meta-item">
                <el-icon><Clock /></el-icon>
                <span>{{ assessment.duration }}分钟</span>
              </div>
              <div class="meta-item">
                <el-icon><Document /></el-icon>
                <span>{{ assessment.questionCount }}题</span>
              </div>
            </div>
          </div>
          
          <div class="card-footer">
            <div class="assessment-progress" v-if="assessment.status === 'in_progress'">
              <div class="progress-label">进度</div>
              <el-progress :percentage="assessment.progress" :show-text="false" />
              <div class="progress-text">{{ assessment.progress }}%</div>
            </div>
            
            <div class="assessment-actions">
              <el-button
                v-if="assessment.status === 'pending'"
                type="primary"
                @click.stop="startAssessment(assessment.id)"
              >
                开始测评
              </el-button>
              <el-button
                v-else-if="assessment.status === 'in_progress'"
                type="primary"
                @click.stop="continueAssessment(assessment.id)"
              >
                继续测评
              </el-button>
              <el-button
                v-else
                type="default"
                @click.stop="viewResult(assessment.id)"
              >
                查看结果
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 测评历史 -->
    <div class="assessment-history" v-if="completedAssessments.length > 0">
      <el-card shadow="hover">
        <template #header>
          <div class="card-header">
            <h3>测评历史</h3>
            <el-button type="text" @click="viewAllHistory">查看全部</el-button>
          </div>
        </template>
        
        <div class="history-list">
          <div
            v-for="assessment in completedAssessments.slice(0, 5)"
            :key="assessment.id"
            class="history-item"
            @click="viewResult(assessment.id)"
          >
            <div class="history-icon">
              <el-icon><component :is="getCategoryIcon(assessment.type)" /></el-icon>
            </div>
            <div class="history-content">
              <div class="history-title">{{ assessment.title }}</div>
              <div class="history-time">{{ formatTime(assessment.completedAt) }}</div>
            </div>
            <div class="history-score">
              <span class="score-label">得分</span>
              <span class="score-value">{{ assessment.score }}</span>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  Document, 
  Plus, 
  Clock
} from '@element-plus/icons-vue'
import type { Assessment } from '@/types'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

const router = useRouter()

// 当前选中的分类
const activeCategory = ref('all')

// 测评分类
const categories = [
  { key: 'all', name: '全部', icon: 'Document' },
  { key: 'interest', name: '兴趣测评', icon: 'Heart' },
  { key: 'ability', name: '能力测评', icon: 'Brain' },
  { key: 'personality', name: '性格测评', icon: 'User' },
  { key: 'value', name: '价值观测评', icon: 'Star' }
]

// 测评数据
const assessments = ref<Assessment[]>([
  {
    id: 1,
    title: '霍兰德职业兴趣测评',
    description: '通过分析您的兴趣偏好，帮助您了解适合的职业方向',
    type: 'interest',
    questions: [],
    duration: 15,
    status: 'completed',
    questionCount: 60,
    progress: 100,
    score: 85,
    completedAt: '2024-03-01T10:30:00Z'
  },
  {
    id: 2,
    title: '多元智能测评',
    description: '评估您在语言、逻辑、空间、音乐等8个维度的智能水平',
    type: 'ability',
    questions: [],
    duration: 20,
    status: 'completed',
    questionCount: 80,
    progress: 100,
    score: 78,
    completedAt: '2024-02-28T15:20:00Z'
  },
  {
    id: 3,
    title: 'MBTI性格测评',
    description: '探索您的性格类型，了解个人特质和职业倾向',
    type: 'personality',
    questions: [],
    duration: 25,
    status: 'in_progress',
    questionCount: 93,
    progress: 45,
    score: 0,
    completedAt: null
  },
  {
    id: 4,
    title: '职业价值观测评',
    description: '了解您的工作价值观，找到与价值观匹配的职业',
    type: 'value',
    questions: [],
    duration: 12,
    status: 'pending',
    questionCount: 40,
    progress: 0,
    score: 0,
    completedAt: null
  },
  {
    id: 5,
    title: '学习风格测评',
    description: '发现您的学习偏好，提高学习效率',
    type: 'ability',
    questions: [],
    duration: 10,
    status: 'pending',
    questionCount: 30,
    progress: 0,
    score: 0,
    completedAt: null
  }
])

// 过滤后的测评列表
const filteredAssessments = computed(() => {
  if (activeCategory.value === 'all') {
    return assessments.value
  }
  return assessments.value.filter(assessment => assessment.type === activeCategory.value)
})

// 已完成的测评
const completedAssessments = computed(() => {
  return assessments.value
    .filter(assessment => assessment.status === 'completed')
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
})

// 获取分类图标
const getCategoryIcon = (type: string) => {
  const iconMap = {
    interest: 'Heart',
    ability: 'Brain',
    personality: 'User',
    value: 'Star'
  }
  return iconMap[type as keyof typeof iconMap] || 'Document'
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

// 格式化时间
const formatTime = (dateString: string) => {
  const date = new Date(dateString)
  return format(date, 'MM-dd HH:mm', { locale: zhCN })
}

// 开始新测评
const startNewAssessment = () => {
  ElMessage.info('请选择要开始的测评')
}

// 查看测评详情
const viewAssessment = (id: number) => {
  router.push(`/assessment/${id}`)
}

// 开始测评
const startAssessment = (id: number) => {
  const assessment = assessments.value.find(a => a.id === id)
  if (assessment) {
    assessment.status = 'in_progress'
    assessment.progress = 0
    ElMessage.success('测评已开始')
    router.push(`/assessment/${id}`)
  }
}

// 继续测评
const continueAssessment = (id: number) => {
  router.push(`/assessment/${id}`)
}

// 查看结果
const viewResult = (id: number) => {
  router.push(`/assessment/${id}/result`)
}

// 查看全部历史
const viewAllHistory = () => {
  ElMessage.info('查看全部测评历史')
}
</script>

<style scoped>
.assessment-page {
  padding: 0;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-8) var(--space-6);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
  color: white;
}

.header-content {
  flex: 1;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: var(--space-2);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.page-subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: var(--space-4);
}

.assessment-categories {
  margin-bottom: var(--space-6);
}

.category-tabs {
  display: flex;
  gap: var(--space-2);
  background: var(--bg-primary);
  padding: var(--space-2);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
}

.category-tab {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-secondary);
  font-weight: 500;
}

.category-tab:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.category-tab.active {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: white;
  box-shadow: var(--shadow-md);
}

.assessment-content {
  margin-bottom: var(--space-8);
}

.assessment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--space-6);
}

.assessment-card {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--border-primary);
}

.assessment-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-color);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-6);
  background: var(--bg-secondary);
}

.assessment-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.assessment-icon .el-icon {
  font-size: 20px;
  color: white;
}

.card-content {
  padding: var(--space-6);
}

.assessment-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.assessment-description {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: var(--space-4);
}

.assessment-meta {
  display: flex;
  gap: var(--space-6);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: 13px;
  color: var(--text-secondary);
}

.meta-item .el-icon {
  font-size: 14px;
}

.card-footer {
  padding: var(--space-6);
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-primary);
}

.assessment-progress {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.progress-label {
  font-size: 13px;
  color: var(--text-secondary);
  min-width: 40px;
}

.progress-text {
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
  min-width: 35px;
  text-align: right;
}

.assessment-actions {
  display: flex;
  justify-content: center;
}

.assessment-actions .el-button {
  width: 100%;
}

.assessment-history {
  margin-top: var(--space-8);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.history-item {
  display: flex;
  align-items: center;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--border-primary);
}

.history-item:hover {
  background: var(--bg-secondary);
  border-color: var(--primary-color);
}

.history-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: var(--space-3);
}

.history-icon .el-icon {
  font-size: 18px;
  color: var(--primary-color);
}

.history-content {
  flex: 1;
  min-width: 0;
}

.history-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.history-time {
  font-size: 12px;
  color: var(--text-secondary);
}

.history-score {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-left: var(--space-3);
}

.score-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: var(--space-1);
}

.score-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary-color);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .assessment-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
  
  .page-header {
    flex-direction: column;
    text-align: center;
    gap: var(--space-4);
  }
}

@media (max-width: 768px) {
  .assessment-grid {
    grid-template-columns: 1fr;
  }
  
  .category-tabs {
    flex-wrap: wrap;
  }
  
  .category-tab {
    flex: 1;
    min-width: 120px;
    justify-content: center;
  }
  
  .page-title {
    font-size: 24px;
  }
}
</style>