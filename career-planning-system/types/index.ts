/**
 * 核心类型定义
 */

// 用户角色
export type UserRole = 'student' | 'teacher' | 'admin' | 'parent';

// 教师细分角色
export type TeacherSubRole = 'class_teacher' | 'subject_teacher' | 'career_counselor';

// 管理员细分角色
export type AdminSubRole = 'grade_director' | 'academic_director' | 'principal' | 'vice_principal';

// 用户信息
export interface User {
  id: string;
  role: UserRole;
  subRole?: TeacherSubRole | AdminSubRole;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// 学生信息
export interface Student {
  id: string;
  userId: string;
  studentId: string; // 学号
  name: string;
  gender: 'male' | 'female';
  grade: number; // 年级：1, 2, 3
  classId: string;
  enrollmentYear: number; // 入学年份
  birthDate?: Date;
  avatar?: string;
}

// 班级信息
export interface Class {
  id: string;
  name: string; // 如：高一(1)班
  grade: number;
  teacherId: string; // 班主任ID
  academicYear: number;
  studentCount: number;
}

// 测评类型
export type AssessmentType = 
  | 'holland' // 霍兰德职业兴趣
  | 'mbti' // 性格测试
  | 'multiple_intelligence' // 多元智能
  | 'subject_ability' // 学科能力
  | 'career_values'; // 职业价值观

// 测评记录
export interface Assessment {
  id: string;
  studentId: string;
  type: AssessmentType;
  resultData: any; // JSON格式的测评结果
  score?: number;
  completedAt: Date;
  interpretation?: string; // AI生成的解读
}

// 专业信息
export interface Major {
  id: string;
  code: string; // 专业代码
  name: string;
  category: string; // 专业类别
  universityId: string;
  universityName: string;
  requiredSubjects: string[]; // 要求的选考科目
  description?: string;
  employmentRate?: number; // 就业率
  averageSalary?: number; // 平均薪资
}

// 高校信息
export interface University {
  id: string;
  name: string;
  code: string;
  province: string;
  city: string;
  level: '985' | '211' | 'double_first_class' | 'provincial' | 'regular';
  type: 'comprehensive' | 'science' | 'engineering' | 'normal' | 'medicine' | 'agriculture' | 'other';
}

// 学科成绩
export interface SubjectScore {
  id: string;
  studentId: string;
  subject: string; // 语文、数学、英语、物理、化学、生物、历史、地理、政治
  score: number;
  maxScore: number;
  examType: 'monthly' | 'midterm' | 'final';
  examDate: Date;
  grade: number; // 年级
  semester: number; // 学期
}

// 科目组合
export type SubjectCombination = string[]; // 如 ['物理', '化学', '生物']

// 专业匹配结果
export interface MajorMatchResult {
  major: Major;
  matchScore: number; // 0-100
  subjectMatch: number; // 学科匹配度
  interestMatch: number; // 兴趣匹配度
  abilityMatch: number; // 能力匹配度
  employmentScore: number; // 就业前景
  reasoning: string; // 推荐理由
}

// 学生画像
export interface StudentProfile {
  student: Student;
  academicData: {
    averageScore: number;
    rankInClass?: number;
    rankInGrade?: number;
    strongSubjects: string[];
    weakSubjects: string[];
    scoreHistory: SubjectScore[];
  };
  assessmentData: {
    holland?: Assessment;
    mbti?: Assessment;
    multipleIntelligence?: Assessment;
    subjectAbility?: Assessment;
    careerValues?: Assessment;
  };
  careerPlanning: {
    targetMajors: string[]; // 意向专业ID列表
    targetUniversities: string[]; // 意向高校ID列表
    subjectCombination?: SubjectCombination;
    careerGoals?: string[];
  };
  activities: {
    competitions: Competition[];
    clubs: ClubActivity[];
    practices: SocialPractice[];
  };
}

// 竞赛获奖
export interface Competition {
  id: string;
  studentId: string;
  name: string;
  level: 'national' | 'provincial' | 'municipal' | 'school';
  award: string; // 奖项等级
  date: Date;
}

// 社团活动
export interface ClubActivity {
  id: string;
  studentId: string;
  clubName: string;
  role?: string; // 职务
  startDate: Date;
  endDate?: Date;
}

// 社会实践
export interface SocialPractice {
  id: string;
  studentId: string;
  title: string;
  description: string;
  date: Date;
  duration: number; // 小时数
}

// 可视化数据类型
export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
  }[];
}
