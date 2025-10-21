import { create } from 'zustand'
import { StudentProfile, AcademicRecord, AssessmentResult, CareerGoal } from '@/types'

interface StudentState {
  profile: StudentProfile | null
  academicRecords: AcademicRecord[]
  assessments: AssessmentResult[]
  careerGoals: CareerGoal[]
  isLoading: boolean
  error: string | null
}

interface StudentActions {
  setProfile: (profile: StudentProfile | null) => void
  updateProfile: (updates: Partial<StudentProfile>) => void
  addAcademicRecord: (record: AcademicRecord) => void
  updateAcademicRecord: (id: string, updates: Partial<AcademicRecord>) => void
  deleteAcademicRecord: (id: string) => void
  addAssessment: (assessment: AssessmentResult) => void
  updateAssessment: (id: string, updates: Partial<AssessmentResult>) => void
  addCareerGoal: (goal: CareerGoal) => void
  updateCareerGoal: (id: string, updates: Partial<CareerGoal>) => void
  deleteCareerGoal: (id: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
  fetchProfile: (studentId: string) => Promise<void>
  fetchAcademicRecords: (studentId: string) => Promise<void>
  fetchAssessments: (studentId: string) => Promise<void>
  fetchCareerGoals: (studentId: string) => Promise<void>
}

export const useStudentStore = create<StudentState & StudentActions>((set, get) => ({
  // 状态
  profile: null,
  academicRecords: [],
  assessments: [],
  careerGoals: [],
  isLoading: false,
  error: null,

  // 动作
  setProfile: (profile) => set({ profile }),

  updateProfile: (updates) => {
    const { profile } = get()
    if (profile) {
      set({ 
        profile: { 
          ...profile, 
          ...updates, 
          updatedAt: new Date() 
        } 
      })
    }
  },

  addAcademicRecord: (record) => {
    set((state) => ({
      academicRecords: [...state.academicRecords, record]
    }))
  },

  updateAcademicRecord: (id, updates) => {
    set((state) => ({
      academicRecords: state.academicRecords.map(record =>
        record.id === id ? { ...record, ...updates } : record
      )
    }))
  },

  deleteAcademicRecord: (id) => {
    set((state) => ({
      academicRecords: state.academicRecords.filter(record => record.id !== id)
    }))
  },

  addAssessment: (assessment) => {
    set((state) => ({
      assessments: [...state.assessments, assessment]
    }))
  },

  updateAssessment: (id, updates) => {
    set((state) => ({
      assessments: state.assessments.map(assessment =>
        assessment.id === id ? { ...assessment, ...updates } : assessment
      )
    }))
  },

  addCareerGoal: (goal) => {
    set((state) => ({
      careerGoals: [...state.careerGoals, goal]
    }))
  },

  updateCareerGoal: (id, updates) => {
    set((state) => ({
      careerGoals: state.careerGoals.map(goal =>
        goal.id === id ? { ...goal, ...updates } : goal
      )
    }))
  },

  deleteCareerGoal: (id) => {
    set((state) => ({
      careerGoals: state.careerGoals.filter(goal => goal.id !== id)
    }))
  },

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),

  fetchProfile: async (studentId) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: 实现从Supabase获取学生档案
      console.log('获取学生档案:', studentId)
      // 模拟数据
      const mockProfile: StudentProfile = {
        id: studentId,
        userId: '1',
        basicInfo: {
          name: '张三',
          gender: 'male',
          birthDate: new Date('2008-01-01'),
          idNumber: '360723200801010001',
          phone: '13800138000',
          address: '江西省赣州市大余县',
          parentName: '张父',
          parentPhone: '13900139000',
          emergencyContact: '张母',
          emergencyPhone: '13700137000'
        },
        academicRecords: [],
        assessments: [],
        careerGoals: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
      set({ profile: mockProfile, isLoading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '获取档案失败',
        isLoading: false 
      })
    }
  },

  fetchAcademicRecords: async (studentId) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: 实现从Supabase获取学术记录
      console.log('获取学术记录:', studentId)
      // 模拟数据
      const mockRecords: AcademicRecord[] = [
        {
          id: '1',
          subject: '语文',
          score: 85,
          maxScore: 100,
          semester: '上学期',
          year: 2024,
          examType: 'midterm',
          rank: 15,
          totalStudents: 50
        },
        {
          id: '2',
          subject: '数学',
          score: 92,
          maxScore: 100,
          semester: '上学期',
          year: 2024,
          examType: 'midterm',
          rank: 8,
          totalStudents: 50
        }
      ]
      set({ academicRecords: mockRecords, isLoading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '获取学术记录失败',
        isLoading: false 
      })
    }
  },

  fetchAssessments: async (studentId) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: 实现从Supabase获取测评结果
      console.log('获取测评结果:', studentId)
      set({ assessments: [], isLoading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '获取测评结果失败',
        isLoading: false 
      })
    }
  },

  fetchCareerGoals: async (studentId) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: 实现从Supabase获取职业目标
      console.log('获取职业目标:', studentId)
      set({ careerGoals: [], isLoading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '获取职业目标失败',
        isLoading: false 
      })
    }
  }
}))