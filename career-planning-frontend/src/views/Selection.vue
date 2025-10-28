<template>
  <div class="selection-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">选科指导</h1>
        <p class="page-subtitle">基于测评结果，为您推荐最适合的选科组合</p>
      </div>
      <div class="header-actions">
        <el-button type="primary" size="large" @click="generateRecommendation">
          <el-icon><Refresh /></el-icon>
          重新生成推荐
        </el-button>
      </div>
    </div>

    <!-- 推荐结果概览 -->
    <div class="recommendation-overview" v-if="recommendations.length > 0">
      <el-card shadow="hover">
        <template #header>
          <h3>推荐结果概览</h3>
        </template>
        
        <div class="overview-content">
          <div class="overview-stats">
            <div class="stat-item">
              <div class="stat-number">{{ recommendations.length }}</div>
              <div class="stat-label">推荐方案</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ topRecommendation?.score || 0 }}%</div>
              <div class="stat-label">最高匹配度</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ selectedCombination ? '已选择' : '待选择' }}</div>
              <div class="stat-label">选择状态</div>
            </div>
          </div>
          
          <div class="overview-chart">
            <div class="chart-container">
              <div class="chart-title">匹配度分布</div>
              <div class="chart-bars">
              <div
                v-for="rec in recommendations.slice(0, 5)"
                :key="rec.id"
                class="chart-bar"
                :style="{ height: `${rec.score}%` }"
              >
                  <div class="bar-value">{{ rec.score }}%</div>
                  <div class="bar-label">{{ rec.name }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 推荐方案列表 -->
    <div class="recommendations-section">
      <div class="section-header">
        <h2>推荐方案</h2>
        <div class="header-filters">
          <el-select v-model="sortBy" placeholder="排序方式" size="small">
            <el-option label="按匹配度排序" value="score" />
            <el-option label="按难度排序" value="difficulty" />
            <el-option label="按就业率排序" value="employment" />
          </el-select>
        </div>
      </div>
      
      <div class="recommendations-grid">
        <div
          v-for="recommendation in sortedRecommendations"
          :key="recommendation.id"
          class="recommendation-card"
          :class="{ selected: selectedCombination?.id === recommendation.id }"
          @click="selectCombination(recommendation)"
        >
          <div class="card-header">
            <div class="recommendation-title">
              <h3>{{ recommendation.name }}</h3>
              <div class="recommendation-tags">
                <el-tag :type="getDifficultyType(recommendation.difficulty)">
                  {{ getDifficultyText(recommendation.difficulty) }}
                </el-tag>
                <el-tag type="info">{{ recommendation.employmentRate }}% 就业率</el-tag>
              </div>
            </div>
            <div class="recommendation-score">
              <div class="score-circle">
                <div class="score-value">{{ recommendation.score }}%</div>
                <div class="score-label">匹配度</div>
              </div>
            </div>
          </div>
          
          <div class="card-content">
            <div class="subjects-section">
              <div class="section-title">选科组合</div>
              <div class="subjects-list">
                <div
                  v-for="subject in recommendation.subjects"
                  :key="subject.id"
                  class="subject-item"
                >
                  <el-icon><Document /></el-icon>
                  <span>{{ subject.name }}</span>
                </div>
              </div>
            </div>
            
            <div class="description-section">
              <div class="section-title">方案描述</div>
              <p class="description-text">{{ recommendation.description }}</p>
            </div>
            
            <div class="pros-cons-section">
              <div class="pros">
                <div class="section-title">优势</div>
                <ul class="pros-list">
                  <li v-for="pro in recommendation.pros" :key="pro">{{ pro }}</li>
                </ul>
              </div>
              <div class="cons">
                <div class="section-title">注意事项</div>
                <ul class="cons-list">
                  <li v-for="con in recommendation.cons" :key="con">{{ con }}</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div class="card-footer">
            <div class="recommendation-actions">
              <el-button type="primary" @click.stop="viewDetails(recommendation.id)">
                查看详情
              </el-button>
              <el-button @click.stop="compareCombination(recommendation.id)">
                对比分析
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 对比分析 -->
    <div class="comparison-section" v-if="comparisonData.length > 0">
      <el-card shadow="hover">
        <template #header>
          <div class="card-header">
            <h3>对比分析</h3>
            <el-button type="text" @click="clearComparison">清除对比</el-button>
          </div>
        </template>
        
        <div class="comparison-table">
          <el-table :data="comparisonData" border>
            <el-table-column prop="name" label="选科组合" width="150" />
            <el-table-column prop="score" label="匹配度" width="100">
              <template #default="{ row }">
                <el-tag :type="getScoreType(row.score)">{{ row.score }}%</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="difficulty" label="难度" width="100">
              <template #default="{ row }">
                <el-tag :type="getDifficultyType(row.difficulty)">
                  {{ getDifficultyText(row.difficulty) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="employmentRate" label="就业率" width="100">
              <template #default="{ row }">
                {{ row.employmentRate }}%
              </template>
            </el-table-column>
            <el-table-column prop="subjects" label="选科组合">
              <template #default="{ row }">
                <el-tag
                  v-for="subject in row.subjects"
                  :key="subject.id"
                  size="small"
                  class="subject-tag"
                >
                  {{ subject.name }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120">
              <template #default="{ row }">
                <el-button type="text" size="small" @click="removeFromComparison(row.id)">
                  移除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-card>
    </div>

    <!-- 确认选择 -->
    <div class="confirmation-section" v-if="selectedCombination">
      <el-card shadow="hover">
        <template #header>
          <h3>确认选择</h3>
        </template>
        
        <div class="confirmation-content">
          <div class="selected-info">
            <h4>您选择的选科组合：{{ selectedCombination.name }}</h4>
            <div class="selected-subjects">
              <el-tag
                v-for="subject in selectedCombination.subjects"
                :key="subject.id"
                type="primary"
                size="large"
              >
                {{ subject.name }}
              </el-tag>
            </div>
          </div>
          
          <div class="confirmation-actions">
            <el-button type="primary" size="large" @click="confirmSelection">
              确认选择
            </el-button>
            <el-button size="large" @click="cancelSelection">
              取消选择
            </el-button>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, Document } from '@element-plus/icons-vue'
import type { SubjectCombination } from '@/types'

const router = useRouter()

// 排序方式
const sortBy = ref('score')

// 选中的组合
const selectedCombination = ref<SubjectCombination | null>(null)

// 对比数据
const comparisonData = ref<SubjectCombination[]>([])

// 推荐方案数据
const recommendations = ref<SubjectCombination[]>([
  {
    id: 1,
    name: '物理+化学+生物',
    subjects: [
      { id: 1, name: '物理', code: 'physics', category: 'optional', description: '自然科学基础学科' },
      { id: 2, name: '化学', code: 'chemistry', category: 'optional', description: '物质变化规律学科' },
      { id: 3, name: '生物', code: 'biology', category: 'optional', description: '生命科学学科' }
    ],
    description: '传统理科组合，适合对自然科学感兴趣的学生，专业覆盖面广',
    difficulty: 'medium',
    popularity: 85,
    employmentRate: 92,
    score: 95,
    pros: ['专业覆盖面广', '就业前景好', '学习难度适中'],
    cons: ['竞争激烈', '需要较强的逻辑思维']
  },
  {
    id: 2,
    name: '物理+化学+地理',
    subjects: [
      { id: 1, name: '物理', code: 'physics', category: 'optional', description: '自然科学基础学科' },
      { id: 2, name: '化学', code: 'chemistry', category: 'optional', description: '物质变化规律学科' },
      { id: 4, name: '地理', code: 'geography', category: 'optional', description: '地球科学学科' }
    ],
    description: '理科组合，适合对地理环境感兴趣的学生',
    difficulty: 'easy',
    popularity: 70,
    employmentRate: 88,
    score: 88,
    pros: ['学习难度较低', '专业选择多样', '就业面广'],
    cons: ['部分专业受限', '需要记忆地理知识']
  },
  {
    id: 3,
    name: '历史+政治+地理',
    subjects: [
      { id: 5, name: '历史', code: 'history', category: 'optional', description: '人文社会科学' },
      { id: 6, name: '政治', code: 'politics', category: 'optional', description: '社会科学基础' },
      { id: 4, name: '地理', code: 'geography', category: 'optional', description: '地球科学学科' }
    ],
    description: '传统文科组合，适合对人文社科感兴趣的学生',
    difficulty: 'easy',
    popularity: 60,
    employmentRate: 75,
    score: 75,
    pros: ['学习难度低', '记忆为主', '适合文科思维'],
    cons: ['专业选择受限', '就业面相对较窄']
  }
])

// 最高推荐方案
const topRecommendation = computed(() => {
  return recommendations.value.reduce((max, current) => 
    current.score > max.score ? current : max
  )
})

// 排序后的推荐方案
const sortedRecommendations = computed(() => {
  const sorted = [...recommendations.value]
  
  switch (sortBy.value) {
    case 'score':
      return sorted.sort((a, b) => b.score - a.score)
    case 'difficulty':
      const difficultyOrder = { easy: 1, medium: 2, hard: 3 }
      return sorted.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty])
    case 'employment':
      return sorted.sort((a, b) => b.employmentRate - a.employmentRate)
    default:
      return sorted
  }
})

// 获取难度类型
const getDifficultyType = (difficulty: string) => {
  const typeMap = {
    easy: 'success',
    medium: 'warning',
    hard: 'danger'
  }
  return typeMap[difficulty as keyof typeof typeMap] || 'info'
}

// 获取难度文本
const getDifficultyText = (difficulty: string) => {
  const textMap = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return textMap[difficulty as keyof typeof textMap] || '未知'
}

// 获取分数类型
const getScoreType = (score: number) => {
  if (score >= 90) return 'success'
  if (score >= 70) return 'warning'
  return 'danger'
}

// 重新生成推荐
const generateRecommendation = () => {
  ElMessage.info('正在重新生成推荐方案...')
  // 这里可以调用API重新生成推荐
}

// 选择组合
const selectCombination = (combination: SubjectCombination) => {
  selectedCombination.value = combination
  ElMessage.success(`已选择：${combination.name}`)
}

// 查看详情
const viewDetails = (id: number) => {
  router.push(`/selection/${id}`)
}

// 对比分析
const compareCombination = (id: number) => {
  const combination = recommendations.value.find(r => r.id === id)
  if (combination && !comparisonData.value.find(c => c.id === id)) {
    comparisonData.value.push(combination)
    ElMessage.success('已添加到对比分析')
  } else {
    ElMessage.warning('该组合已在对比列表中')
  }
}

// 移除对比
const removeFromComparison = (id: number) => {
  const index = comparisonData.value.findIndex(c => c.id === id)
  if (index > -1) {
    comparisonData.value.splice(index, 1)
    ElMessage.success('已移除对比')
  }
}

// 清除对比
const clearComparison = () => {
  comparisonData.value = []
  ElMessage.success('已清除对比分析')
}

// 确认选择
const confirmSelection = async () => {
  if (!selectedCombination.value) return
  
  try {
    await ElMessageBox.confirm(
      `确定选择"${selectedCombination.value.name}"作为您的选科组合吗？`,
      '确认选择',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 这里可以调用API保存选择
    ElMessage.success('选科组合已确认')
    selectedCombination.value = null
  } catch {
    // 用户取消
  }
}

// 取消选择
const cancelSelection = () => {
  selectedCombination.value = null
  ElMessage.info('已取消选择')
}
</script>

<style scoped>
.selection-page {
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

.recommendation-overview {
  margin-bottom: var(--space-8);
}

.overview-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--space-8);
}

.overview-stats {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: var(--space-1);
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.overview-chart {
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-container {
  width: 100%;
  max-width: 400px;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-4);
  text-align: center;
}

.chart-bars {
  display: flex;
  align-items: end;
  gap: var(--space-2);
  height: 200px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  position: relative;
  min-height: 20px;
  display: flex;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  padding: var(--space-2);
}

.bar-value {
  color: white;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: var(--space-1);
}

.bar-label {
  color: white;
  font-size: 10px;
  text-align: center;
  line-height: 1.2;
}

.recommendations-section {
  margin-bottom: var(--space-8);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
}

.section-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.recommendations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-6);
}

.recommendation-card {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.recommendation-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-color);
}

.recommendation-card.selected {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: var(--space-6);
  background: var(--bg-secondary);
}

.recommendation-title h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 var(--space-2) 0;
}

.recommendation-tags {
  display: flex;
  gap: var(--space-2);
}

.recommendation-score {
  text-align: center;
}

.score-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
}

.score-value {
  font-size: 18px;
  font-weight: 700;
}

.score-label {
  font-size: 10px;
  opacity: 0.9;
}

.card-content {
  padding: var(--space-6);
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.subjects-section {
  margin-bottom: var(--space-4);
}

.subjects-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.subject-item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2) var(--space-3);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  font-size: 13px;
  color: var(--text-primary);
}

.subject-item .el-icon {
  font-size: 14px;
  color: var(--primary-color);
}

.description-section {
  margin-bottom: var(--space-4);
}

.description-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
}

.pros-cons-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.pros-list,
.cons-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.pros-list li,
.cons-list li {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: var(--space-1);
  position: relative;
  padding-left: var(--space-4);
}

.pros-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--success-color);
  font-weight: bold;
}

.cons-list li::before {
  content: '⚠';
  position: absolute;
  left: 0;
  color: var(--warning-color);
  font-weight: bold;
}

.card-footer {
  padding: var(--space-6);
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-primary);
}

.recommendation-actions {
  display: flex;
  gap: var(--space-3);
}

.recommendation-actions .el-button {
  flex: 1;
}

.comparison-section {
  margin-bottom: var(--space-8);
}

.comparison-table {
  overflow-x: auto;
}

.subject-tag {
  margin-right: var(--space-1);
  margin-bottom: var(--space-1);
}

.confirmation-section {
  margin-bottom: var(--space-8);
}

.confirmation-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.selected-info h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 var(--space-3) 0;
}

.selected-subjects {
  display: flex;
  gap: var(--space-2);
}

.confirmation-actions {
  display: flex;
  gap: var(--space-4);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .overview-content {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
  
  .recommendations-grid {
    grid-template-columns: 1fr;
  }
  
  .pros-cons-section {
    grid-template-columns: 1fr;
  }
  
  .confirmation-content {
    flex-direction: column;
    gap: var(--space-4);
    text-align: center;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    text-align: center;
    gap: var(--space-4);
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .chart-bars {
    height: 150px;
  }
  
  .recommendation-actions {
    flex-direction: column;
  }
}
</style>