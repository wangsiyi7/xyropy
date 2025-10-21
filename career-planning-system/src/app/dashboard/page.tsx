'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useAuthStore } from '@/store/auth'
import { UserRole } from '@/types'
import { 
  Users, 
  BookOpen, 
  Target, 
  TrendingUp, 
  GraduationCap,
  FileText,
  BarChart3,
  Clock
} from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuthStore()

  // 根据用户角色显示不同的仪表板内容
  const renderDashboardContent = () => {
    if (!user) return null

    switch (user.role) {
      case UserRole.STUDENT:
        return <StudentDashboard />
      case UserRole.TEACHER:
        return <TeacherDashboard />
      case UserRole.ADMIN:
        return <AdminDashboard />
      case UserRole.PARENT:
        return <ParentDashboard />
      default:
        return <StudentDashboard />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* 欢迎信息 */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          欢迎回来，{user?.profile.name}！
        </h1>
        <p className="text-blue-100">
          {user?.role === UserRole.STUDENT && '开始您的职业规划之旅'}
          {user?.role === UserRole.TEACHER && '管理您的学生档案'}
          {user?.role === UserRole.ADMIN && '查看系统整体情况'}
          {user?.role === UserRole.PARENT && '了解孩子的学习进展'}
        </p>
      </div>

      {/* 仪表板内容 */}
      {renderDashboardContent()}
    </div>
  )
}

// 学生仪表板
const StudentDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* 快速统计 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">完成测评</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3/5</div>
          <p className="text-xs text-muted-foreground">
            还有2个测评待完成
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">职业目标</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">2</div>
          <p className="text-xs text-muted-foreground">
            已设定职业目标
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">平均成绩</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">85.6</div>
          <p className="text-xs text-muted-foreground">
            较上月提升2.3分
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">推荐专业</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">5</div>
          <p className="text-xs text-muted-foreground">
            基于您的测评结果
          </p>
        </CardContent>
      </Card>

      {/* 最近活动 */}
      <Card className="col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle>最近活动</CardTitle>
          <CardDescription>您的学习记录和测评进展</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">完成兴趣测评</p>
                <p className="text-xs text-gray-500">2小时前</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">数学成绩更新</p>
                <p className="text-xs text-gray-500">1天前</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">职业目标设定</p>
                <p className="text-xs text-gray-500">3天前</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 学习进度 */}
      <Card className="col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle>学习进度</CardTitle>
          <CardDescription>各科目成绩趋势</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-2" />
              <p>图表组件待实现</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// 教师仪表板
const TeacherDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">班级学生</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">48</div>
          <p className="text-xs text-muted-foreground">
            高一(3)班学生总数
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">完成测评</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">42</div>
          <p className="text-xs text-muted-foreground">
            87.5% 学生完成测评
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">平均成绩</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">82.3</div>
          <p className="text-xs text-muted-foreground">
            班级平均分
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">待处理</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">6</div>
          <p className="text-xs text-muted-foreground">
            待审核的测评报告
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

// 管理员仪表板
const AdminDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">总用户数</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">1,250</div>
          <p className="text-xs text-muted-foreground">
            包含学生、教师、家长
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">活跃用户</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">856</div>
          <p className="text-xs text-muted-foreground">
            本月活跃用户
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">完成测评</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">2,340</div>
          <p className="text-xs text-muted-foreground">
            累计完成测评次数
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">系统状态</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">正常</div>
          <p className="text-xs text-muted-foreground">
            系统运行正常
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

// 家长仪表板
const ParentDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">孩子姓名</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">张三</div>
          <p className="text-xs text-muted-foreground">
            高一(3)班
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">完成测评</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3/5</div>
          <p className="text-xs text-muted-foreground">
            测评完成进度
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">平均成绩</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">85.6</div>
          <p className="text-xs text-muted-foreground">
            本学期平均分
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">职业目标</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">2</div>
          <p className="text-xs text-muted-foreground">
            已设定目标数量
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default DashboardPage