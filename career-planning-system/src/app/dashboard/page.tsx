'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { 
  StudentProgressChart, 
  MajorDistributionChart, 
  ClassComparisonChart,
  AssessmentTrendChart 
} from '@/components/dashboard/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserRole } from '@/types';
import { 
  TrendingUp, 
  Users, 
  Target, 
  BookOpen,
  Calendar,
  MessageSquare
} from 'lucide-react';

// 模拟数据 - 实际应用中应该从API获取
const mockUserRole = UserRole.STUDENT;

const recentActivities = [
  {
    id: 1,
    type: 'assessment',
    title: '完成性格测试',
    description: 'MBTI性格类型评估已完成',
    time: '2小时前',
    icon: Target,
  },
  {
    id: 2,
    type: 'career',
    title: '查看专业推荐',
    description: '浏览了计算机科学与技术专业',
    time: '4小时前',
    icon: BookOpen,
  },
  {
    id: 3,
    type: 'profile',
    title: '更新个人信息',
    description: '完善了学习经历和兴趣爱好',
    time: '1天前',
    icon: Users,
  },
  {
    id: 4,
    type: 'plan',
    title: '制定学习计划',
    description: '为数学和物理制定了详细学习计划',
    time: '2天前',
    icon: Calendar,
  },
];

const quickActions = [
  {
    title: '开始评估',
    description: '进行职业兴趣和能力测试',
    href: '/assessments',
    icon: Target,
    color: 'bg-blue-500',
  },
  {
    title: '查看专业',
    description: '浏览推荐的专业信息',
    href: '/majors',
    icon: BookOpen,
    color: 'bg-green-500',
  },
  {
    title: '职业规划',
    description: '制定个人职业发展计划',
    href: '/career-plan',
    icon: TrendingUp,
    color: 'bg-purple-500',
  },
  {
    title: '联系老师',
    description: '与指导老师进行沟通',
    href: '/communication',
    icon: MessageSquare,
    color: 'bg-orange-500',
  },
];

export default function DashboardPage() {
  return (
    <MainLayout userRole={mockUserRole}>
      <div className="space-y-8">
        {/* 欢迎信息 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">
            欢迎回来，张同学！
          </h1>
          <p className="text-blue-100">
            今天是2024年12月19日，您的职业规划进展如何？让我们继续探索您的未来之路。
          </p>
        </div>

        {/* 概览卡片 */}
        <OverviewCards userRole={mockUserRole} />

        {/* 图表区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StudentProgressChart />
          <MajorDistributionChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ClassComparisonChart />
          <AssessmentTrendChart />
        </div>

        {/* 快速操作和最近活动 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 快速操作 */}
          <Card>
            <CardHeader>
              <CardTitle>快速操作</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <a
                    key={index}
                    href={action.href}
                    className="p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all group"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 最近活动 */}
          <Card>
            <CardHeader>
              <CardTitle>最近活动</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}