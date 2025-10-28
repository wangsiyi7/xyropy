// 用户相关类型
export interface User {
  id: number
  username: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: 'student' | 'teacher' | 'parent' | 'admin'
  grade?: string
  class?: string
  school?: string
  createdAt: string
  updatedAt: string
}

export interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

export interface LoginResponse {
  token: string
  user: User
  expires: number
}

// 测评相关类型
export interface Assessment {
  id: number
  title: string
  description: string
  type: 'interest' | 'ability' | 'personality' | 'value'
  questions: Question[]
  duration: number
  status: 'draft' | 'published' | 'archived'
  createdAt: string
  updatedAt: string
}

export interface Question {
  id: number
  content: string
  type: 'single' | 'multiple' | 'scale' | 'text'
  options?: QuestionOption[]
  required: boolean
  order: number
}

export interface QuestionOption {
  id: number
  content: string
  value: string | number
  score?: number
}

export interface AssessmentResult {
  id: number
  assessmentId: number
  userId: number
  answers: Answer[]
  scores: Record<string, number>
  analysis: string
  recommendations: string[]
  completedAt: string
}

export interface Answer {
  questionId: number
  value: string | number | string[]
  score?: number
}

// 选科相关类型
export interface Subject {
  id: number
  name: string
  code: string
  category: 'required' | 'optional'
  description?: string
}

export interface SubjectCombination {
  id: number
  name: string
  subjects: Subject[]
  description?: string
  difficulty: 'easy' | 'medium' | 'hard'
  popularity: number
  employmentRate: number
}

export interface SelectionRecommendation {
  id: number
  userId: number
  combinations: SubjectCombination[]
  scores: Record<string, number>
  reasons: string[]
  risks: string[]
  alternatives: SubjectCombination[]
  createdAt: string
}

// 专业相关类型
export interface Major {
  id: number
  name: string
  code: string
  category: string
  description: string
  requirements: string[]
  careerProspects: string[]
  salaryRange: {
    min: number
    max: number
  }
  employmentRate: number
  universities: University[]
}

export interface University {
  id: number
  name: string
  code: string
  level: '985' | '211' | 'ordinary' | 'vocational'
  location: string
  website?: string
  description?: string
}

export interface Career {
  id: number
  name: string
  category: string
  description: string
  requirements: string[]
  salaryRange: {
    min: number
    max: number
  }
  growthProspect: 'high' | 'medium' | 'low'
  relatedMajors: Major[]
}

// 规划相关类型
export interface CareerPlan {
  id: number
  userId: number
  title: string
  description: string
  goals: Goal[]
  timeline: PlanTimeline[]
  status: 'draft' | 'active' | 'completed' | 'paused'
  createdAt: string
  updatedAt: string
}

export interface Goal {
  id: number
  title: string
  description: string
  type: 'short' | 'medium' | 'long'
  deadline: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  progress: number
}

export interface PlanTimeline {
  id: number
  title: string
  description: string
  startDate: string
  endDate: string
  status: 'pending' | 'in_progress' | 'completed'
  milestones: Milestone[]
}

export interface Milestone {
  id: number
  title: string
  description: string
  deadline: string
  status: 'pending' | 'completed'
  completedAt?: string
}

// API响应类型
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  timestamp: string
}

export interface PaginationParams {
  page: number
  pageSize: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginationResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 表单相关类型
export interface FormRule {
  required?: boolean
  message?: string
  trigger?: string | string[]
  validator?: (rule: any, value: any, callback: any) => void
  min?: number
  max?: number
  pattern?: RegExp
}

// 图表相关类型
export interface ChartData {
  name: string
  value: number
  color?: string
}

export interface ChartOption {
  title?: {
    text: string
    left?: string | number
    top?: string | number
  }
  tooltip?: unknown
  legend?: unknown
  xAxis?: unknown
  yAxis?: unknown
  series?: unknown[]
  grid?: unknown
}

// 路由相关类型
export interface RouteMeta {
  title?: string
  icon?: string
  requiresAuth?: boolean
  roles?: string[]
  hidden?: boolean
  keepAlive?: boolean
}

// 组件Props类型
export interface ComponentProps {
  visible?: boolean
  loading?: boolean
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
}

// 统计数据类型
export interface Statistics {
  totalUsers: number
  totalAssessments: number
  totalSelections: number
  totalPlans: number
  monthlyGrowth: {
    users: number
    assessments: number
    selections: number
    plans: number
  }
}

// 通知类型
export interface Notification {
  id: number
  title: string
  content: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: string
}

// 文件上传类型
export interface UploadFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  status: 'uploading' | 'success' | 'error'
  progress: number
}

// 搜索相关类型
export interface SearchParams {
  keyword: string
  category?: string
  filters?: Record<string, unknown>
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface SearchResult<T> {
  items: T[]
  total: number
  suggestions: string[]
  filters: Record<string, unknown[]>
}