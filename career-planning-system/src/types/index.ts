// 用户角色枚举
export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
  PARENT = 'parent',
}

// 细分角色枚举
export enum SubRole {
  // 教师细分角色
  CLASS_TEACHER = 'class_teacher',
  SUBJECT_TEACHER = 'subject_teacher',
  GRADE_HEAD = 'grade_head',
  PSYCHOLOGY_TEACHER = 'psychology_teacher',
  CAREER_COUNSELOR = 'career_counselor',
  
  // 管理员细分角色
  SYSTEM_ADMIN = 'system_admin',
  DATA_ADMIN = 'data_admin',
  
  // 家长细分角色
  FATHER = 'father',
  MOTHER = 'mother',
  GUARDIAN = 'guardian',
}

// 用户基础信息
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  subRole?: SubRole;
  avatar?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

// 学生信息
export interface Student extends User {
  studentId: string;
  grade: number;
  classId: string;
  className: string;
  admissionYear: number;
  gender: 'male' | 'female';
  birthDate: string;
  idCard?: string;
  address?: string;
  parentIds: string[];
  teacherIds: string[];
}

// 教师信息
export interface Teacher extends User {
  teacherId: string;
  subjects: string[];
  classes: string[];
  grade?: number;
  department?: string;
  title?: string;
  workYears?: number;
}

// 班级信息
export interface Class {
  id: string;
  name: string;
  grade: number;
  classTeacherId: string;
  studentCount: number;
  createdAt: string;
}

// 评估类型
export enum AssessmentType {
  PERSONALITY = 'personality',
  INTEREST = 'interest',
  ABILITY = 'ability',
  VALUE = 'value',
  LEARNING_STYLE = 'learning_style',
  CAREER_READINESS = 'career_readiness',
}

// 评估结果
export interface Assessment {
  id: string;
  studentId: string;
  type: AssessmentType;
  title: string;
  score: number;
  maxScore: number;
  details: Record<string, unknown>;
  completedAt: string;
  createdAt: string;
}

// 学生画像
export interface StudentProfile {
  id: string;
  studentId: string;
  personalityType?: string;
  interestAreas: string[];
  abilityStrengths: string[];
  learningStyle: string;
  careerReadiness: number;
  recommendedMajors: string[];
  recommendedCareers: string[];
  lastUpdated: string;
}

// 专业信息
export interface Major {
  id: string;
  name: string;
  code: string;
  category: string;
  description: string;
  requiredSubjects: string[];
  recommendedSubjects: string[];
  universities: string[];
  careerPaths: string[];
  employmentRate: number;
  avgSalary: number;
}

// 院校信息
export interface University {
  id: string;
  name: string;
  code: string;
  type: '985' | '211' | '双一流' | '普通本科' | '专科';
  location: string;
  province: string;
  majors: string[];
  admissionScore: Record<number, number>; // 年份 -> 分数
  website: string;
}

// 职业信息
export interface Career {
  id: string;
  name: string;
  category: string;
  description: string;
  requiredEducation: string;
  requiredSkills: string[];
  relatedMajors: string[];
  avgSalary: number;
  growthProspect: 'high' | 'medium' | 'low';
  workEnvironment: string;
}

// 选科组合
export interface SubjectCombination {
  id: string;
  name: string;
  requiredSubjects: string[];
  optionalSubjects: string[];
  recommendedMajors: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  popularity: number;
}

// 数据可视化配置
export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'radar' | 'scatter';
  title: string;
  data: unknown[];
  options?: Record<string, unknown>;
}

// 仪表板数据
export interface DashboardData {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  assessmentCompletion: number;
  recentActivities: Activity[];
  charts: ChartConfig[];
}

// 活动记录
export interface Activity {
  id: string;
  type: 'assessment' | 'login' | 'profile_update' | 'career_plan';
  userId: string;
  description: string;
  timestamp: string;
}

// API响应类型
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 分页参数
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// 分页响应
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}