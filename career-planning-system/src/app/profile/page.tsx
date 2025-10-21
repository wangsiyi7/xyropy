'use client'

import React, { useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useStudentStore } from '@/store/student'
import { useAuthStore } from '@/store/auth'
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, Target, BookOpen } from 'lucide-react'
import { formatDate, calculateAge } from '@/lib/utils'

const ProfilePage = () => {
  const { user } = useAuthStore()
  const { profile, fetchProfile, isLoading } = useStudentStore()

  useEffect(() => {
    if (user?.id) {
      fetchProfile(user.id)
    }
  }, [user?.id, fetchProfile])

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-gray-500">无法加载学生档案</p>
            <Button className="mt-4" onClick={() => user?.id && fetchProfile(user.id)}>
              重新加载
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">个人档案</h1>
          <p className="text-gray-600">查看和管理您的个人信息</p>
        </div>
        <Button>编辑档案</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 基本信息 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>基本信息</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold">{profile.basicInfo.name}</h3>
                <p className="text-gray-500">
                  {profile.basicInfo.gender === 'male' ? '男' : '女'} • 
                  {calculateAge(profile.basicInfo.birthDate)}岁
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{user?.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{profile.basicInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{profile.basicInfo.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    出生日期：{formatDate(profile.basicInfo.birthDate)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 家长信息 */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>家长信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700">父亲/母亲</p>
                <p className="text-sm text-gray-600">{profile.basicInfo.parentName}</p>
                <p className="text-sm text-gray-600">{profile.basicInfo.parentPhone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">紧急联系人</p>
                <p className="text-sm text-gray-600">{profile.basicInfo.emergencyContact}</p>
                <p className="text-sm text-gray-600">{profile.basicInfo.emergencyPhone}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 详细信息 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 学习记录 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>学习记录</span>
              </CardTitle>
              <CardDescription>最近的学习成绩和表现</CardDescription>
            </CardHeader>
            <CardContent>
              {profile.academicRecords.length > 0 ? (
                <div className="space-y-4">
                  {profile.academicRecords.slice(0, 5).map((record) => (
                    <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{record.subject}</p>
                        <p className="text-sm text-gray-600">
                          {record.semester} • {record.year}年 • {record.examType === 'midterm' ? '期中' : '期末'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold">{record.score}</p>
                        <p className="text-sm text-gray-600">/{record.maxScore}</p>
                        {record.rank && (
                          <p className="text-xs text-gray-500">排名 {record.rank}/{record.totalStudents}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>暂无学习记录</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 测评结果 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>测评结果</span>
              </CardTitle>
              <CardDescription>兴趣、能力和性格测评结果</CardDescription>
            </CardHeader>
            <CardContent>
              {profile.assessments.length > 0 ? (
                <div className="space-y-4">
                  {profile.assessments.map((assessment) => (
                    <div key={assessment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">
                          {assessment.type === 'interest' && '兴趣测评'}
                          {assessment.type === 'ability' && '能力评估'}
                          {assessment.type === 'personality' && '性格测试'}
                          {assessment.type === 'values' && '价值观测评'}
                          {assessment.type === 'learning_style' && '学习风格'}
                        </p>
                        <p className="text-sm text-gray-600">
                          完成时间：{formatDate(assessment.completedAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        {assessment.score && (
                          <p className="text-lg font-semibold">{assessment.score}分</p>
                        )}
                        <p className="text-sm text-gray-600">查看详情</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Target className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>暂无测评记录</p>
                  <Button className="mt-4" variant="outline">
                    开始测评
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 职业目标 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <GraduationCap className="h-5 w-5" />
                <span>职业目标</span>
              </CardTitle>
              <CardDescription>您的职业规划和发展目标</CardDescription>
            </CardHeader>
            <CardContent>
              {profile.careerGoals.length > 0 ? (
                <div className="space-y-4">
                  {profile.careerGoals.map((goal) => (
                    <div key={goal.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{goal.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>目标专业：{goal.targetMajor}</span>
                            <span>目标大学：{goal.targetUniversity}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            goal.priority === 'high' ? 'bg-red-100 text-red-800' :
                            goal.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {goal.priority === 'high' ? '高优先级' :
                             goal.priority === 'medium' ? '中优先级' : '低优先级'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>暂无职业目标</p>
                  <Button className="mt-4" variant="outline">
                    设定目标
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage