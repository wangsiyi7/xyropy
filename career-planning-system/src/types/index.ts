// 用户角色枚举
export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
  PARENT = 'parent'
}

// 细分角色枚举
export enum SubRole {
  // 学生角色
  FRESHMAN = 'freshman', // 高一新生
  SOPHOMORE = 'sophomore', // 高二学生
  JUNIOR = 'junior', // 高三学生
  
  // 教师角色
  CLASS_TEACHER = 'class_teacher', // 班主任
  SUBJECT_TEACHER = 'subject_teacher', // 学科教师
  GRADE_HEAD = 'grade_head', // 年级主任
  COUNSELOR = 'counselor', // 心理辅导员
  
  // 管理员角色
  SYSTEM_ADMIN = 'system_admin', // 系统管理员
  DATA_ADMIN = 'data_admin', // 数据管理员
  
  // 家长角色
  FATHER = 'father', // 父亲
  MOTHER = 'mother', // 母亲
  GUARDIAN = 'guardian' // 监护人
}

// 用户接口
export interface User {
  id: string
  email: string
  role: UserRole
  subRole?: SubRole
  profile: UserProfile
  createdAt: Date
  updatedAt: Date
}

// 用户档案接口
export interface UserProfile {
  name: string
  avatar?: string
  phone?: string
  department?: string // 部门/班级
  position?: string // 职位
  permissions: string[]
}

// 学生档案接口
export interface StudentProfile {
  id: string
  userId: string
  basicInfo: BasicInfo
  academicRecords: AcademicRecord[]
  assessments: AssessmentResult[]
  careerGoals: CareerGoal[]
  createdAt: Date
  updatedAt: Date
}

// 基本信息
export interface BasicInfo {
  name: string
  gender: 'male' | 'female'
  birthDate: Date
  idNumber: string
  phone: string
  address: string
  parentName: string
  parentPhone: string
  emergencyContact: string
  emergencyPhone: string
  photo?: string
}

// 学术记录
export interface AcademicRecord {
  id: string
  subject: string
  score: number
  maxScore: number
  semester: string
  year: number
  examType: 'midterm' | 'final' | 'mock' | 'entrance'
  rank?: number
  totalStudents?: number
}

// 测评结果
export interface AssessmentResult {
  id: string
  type: AssessmentType
  results: any
  completedAt: Date
  score?: number
}

// 测评类型
export enum AssessmentType {
  INTEREST = 'interest', // 兴趣测评
  ABILITY = 'ability', // 能力评估
  PERSONALITY = 'personality', // 性格测试
  VALUES = 'values', // 价值观测评
  LEARNING_STYLE = 'learning_style' // 学习风格
}

// 职业目标
export interface CareerGoal {
  id: string
  title: string
  description: string
  targetMajor: string
  targetUniversity: string
  priority: 'high' | 'medium' | 'low'
  deadline?: Date
  status: 'active' | 'completed' | 'cancelled'
}

// 专业信息
export interface Major {
  id: string
  name: string
  university: string
  category: string
  requirements: MajorRequirements
  employmentData: EmploymentData
  description: string
  createdAt: Date
}

// 专业要求
export interface MajorRequirements {
  subjectCombination: string[] // 选科组合
  minScore: number // 最低分数
  specialRequirements?: string[] // 特殊要求
  physicalRequirements?: string[] // 身体要求
}

// 就业数据
export interface EmploymentData {
  employmentRate: number // 就业率
  avgSalary: number // 平均薪资
  topEmployers: string[] // 主要雇主
  careerPaths: string[] // 职业路径
  growthProspect: 'high' | 'medium' | 'low' // 发展前景
}

// 选科组合
export interface SubjectCombination {
  id: string
  name: string
  subjects: string[]
  majorRequirements: string[]
  successRate: number
  description: string
}

// 数据可视化配置
export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'radar' | 'scatter'
  title: string
  data: any[]
  options?: any
}

// 仪表板配置
export interface DashboardConfig {
  id: string
  name: string
  role: UserRole
  widgets: WidgetConfig[]
  layout: LayoutConfig
}

// 组件配置
export interface WidgetConfig {
  id: string
  type: string
  title: string
  dataSource: string
  position: { x: number; y: number; w: number; h: number }
  config: any
}

// 布局配置
export interface LayoutConfig {
  columns: number
  rowHeight: number
  margin: [number, number]
}

// API响应接口
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// 分页接口
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// 分页响应
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}