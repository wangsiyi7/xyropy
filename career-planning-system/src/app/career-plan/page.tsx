'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types';
import { 
  Target, 
  BookOpen, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  Clock,
  Star,
  Plus,
  Edit
} from 'lucide-react';

// 模拟职业规划数据
const mockCareerPlan = {
  currentPhase: '探索期',
  phases: [
    {
      id: 1,
      name: '探索期',
      description: '了解自己的兴趣、性格和能力',
      status: 'current',
      startDate: '2024-09-01',
      endDate: '2024-12-31',
      tasks: [
        { id: 1, title: '完成性格测试', completed: true, priority: 'high' },
        { id: 2, title: '进行兴趣评估', completed: true, priority: 'high' },
        { id: 3, title: '参加职业体验活动', completed: false, priority: 'medium' },
        { id: 4, title: '与职业指导老师交流', completed: false, priority: 'medium' },
      ],
    },
    {
      id: 2,
      name: '定向期',
      description: '确定专业方向和职业目标',
      status: 'upcoming',
      startDate: '2025-01-01',
      endDate: '2025-06-30',
      tasks: [
        { id: 5, title: '确定选科组合', completed: false, priority: 'high' },
        { id: 6, title: '制定学习计划', completed: false, priority: 'high' },
        { id: 7, title: '参加专业体验', completed: false, priority: 'medium' },
        { id: 8, title: '建立职业网络', completed: false, priority: 'low' },
      ],
    },
    {
      id: 3,
      name: '发展期',
      description: '提升专业能力和职业素养',
      status: 'upcoming',
      startDate: '2025-07-01',
      endDate: '2026-06-30',
      tasks: [
        { id: 9, title: '深入学习专业课程', completed: false, priority: 'high' },
        { id: 10, title: '参加实习实践', completed: false, priority: 'high' },
        { id: 11, title: '考取相关证书', completed: false, priority: 'medium' },
        { id: 12, title: '参加竞赛活动', completed: false, priority: 'medium' },
      ],
    },
  ],
  goals: [
    {
      id: 1,
      title: '短期目标（1年内）',
      description: '完成职业探索，确定专业方向',
      deadline: '2025-01-01',
      progress: 60,
      status: 'in_progress',
    },
    {
      id: 2,
      title: '中期目标（2-3年）',
      description: '进入理想大学，学习心仪专业',
      deadline: '2026-09-01',
      progress: 20,
      status: 'in_progress',
    },
    {
      id: 3,
      title: '长期目标（5-10年）',
      description: '成为优秀的心理咨询师',
      deadline: '2030-12-31',
      progress: 5,
      status: 'planned',
    },
  ],
  recommendedMajors: [
    {
      id: 1,
      name: '心理学',
      university: '北京师范大学',
      match: 95,
      description: '研究人类心理现象及其规律的科学',
      requirements: ['语文', '数学', '英语', '生物'],
      careerPaths: ['心理咨询师', '教育心理学家', '人力资源专家'],
    },
    {
      id: 2,
      name: '教育学',
      university: '华东师范大学',
      match: 90,
      description: '培养教育理论和实践能力的专业',
      requirements: ['语文', '数学', '英语', '历史'],
      careerPaths: ['教师', '教育管理者', '教育研究员'],
    },
    {
      id: 3,
      name: '艺术设计',
      university: '中国美术学院',
      match: 88,
      description: '培养创意设计和艺术表现能力',
      requirements: ['语文', '数学', '英语', '美术'],
      careerPaths: ['平面设计师', 'UI设计师', '艺术指导'],
    },
  ],
  actionItems: [
    {
      id: 1,
      title: '参加职业体验活动',
      description: '参观心理咨询机构，了解工作内容',
      dueDate: '2024-12-25',
      priority: 'high',
      status: 'pending',
    },
    {
      id: 2,
      title: '阅读心理学书籍',
      description: '阅读《心理学与生活》等入门书籍',
      dueDate: '2024-12-31',
      priority: 'medium',
      status: 'in_progress',
    },
    {
      id: 3,
      title: '联系职业指导老师',
      description: '预约与心理老师的面谈时间',
      dueDate: '2024-12-20',
      priority: 'high',
      status: 'completed',
    },
  ],
};

export default function CareerPlanPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: '概览', icon: Target },
    { id: 'phases', label: '发展阶段', icon: Calendar },
    { id: 'goals', label: '目标设定', icon: TrendingUp },
    { id: 'majors', label: '专业推荐', icon: BookOpen },
    { id: 'actions', label: '行动计划', icon: CheckCircle },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'current':
        return 'bg-purple-100 text-purple-800';
      case 'upcoming':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* 当前阶段 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>当前阶段</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {mockCareerPlan.currentPhase}
            </div>
            <p className="text-gray-600 mb-4">
              了解自己的兴趣、性格和能力
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">完成度: 60%</p>
          </div>
        </CardContent>
      </Card>

      {/* 快速统计 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8</p>
                <p className="text-sm text-gray-500">已完成任务</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4</p>
                <p className="text-sm text-gray-500">进行中任务</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-sm text-gray-500">推荐专业</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 最近活动 */}
      <Card>
        <CardHeader>
          <CardTitle>最近活动</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">完成性格测试</p>
                <p className="text-xs text-gray-500">2小时前</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">查看心理学专业信息</p>
                <p className="text-xs text-gray-500">4小时前</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Target className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">更新职业目标</p>
                <p className="text-xs text-gray-500">1天前</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPhases = () => (
    <div className="space-y-6">
      {mockCareerPlan.phases.map((phase, index) => (
        <Card key={phase.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                  phase.status === 'current' ? 'bg-blue-600' : 
                  phase.status === 'upcoming' ? 'bg-gray-400' : 'bg-green-600'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <CardTitle className="text-lg">{phase.name}</CardTitle>
                  <p className="text-sm text-gray-500">{phase.description}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(phase.status)}`}>
                {phase.status === 'current' ? '进行中' : 
                 phase.status === 'upcoming' ? '即将开始' : '已完成'}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-500">
                <span>开始时间: {phase.startDate}</span>
                <span>结束时间: {phase.endDate}</span>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">任务列表</h4>
                {phase.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        task.completed ? 'bg-green-500' : 'bg-gray-300'
                      }`}>
                        {task.completed && <CheckCircle className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority === 'high' ? '高' : 
                       task.priority === 'medium' ? '中' : '低'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderGoals = () => (
    <div className="space-y-6">
      {mockCareerPlan.goals.map((goal) => (
        <Card key={goal.id}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">{goal.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{goal.description}</p>
                <p className="text-xs text-gray-400 mt-2">截止时间: {goal.deadline}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(goal.status)}`}>
                {goal.status === 'in_progress' ? '进行中' : 
                 goal.status === 'planned' ? '计划中' : '已完成'}
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>完成进度</span>
                <span>{goal.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderMajors = () => (
    <div className="space-y-6">
      {mockCareerPlan.recommendedMajors.map((major) => (
        <Card key={major.id}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">{major.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{major.university}</p>
                <p className="text-sm text-gray-600 mt-2">{major.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{major.match}%</div>
                <div className="text-sm text-gray-500">匹配度</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">选科要求</h4>
                <div className="flex flex-wrap gap-2">
                  {major.requirements.map((req, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">职业方向</h4>
                <div className="space-y-1">
                  {major.careerPaths.map((path, index) => (
                    <p key={index} className="text-sm text-gray-600">• {path}</p>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <Button size="sm" className="flex-1">
                查看详情
              </Button>
              <Button size="sm" variant="outline">
                添加到关注
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderActions = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-gray-900">行动计划</h2>
        <Button size="sm" className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>添加任务</span>
        </Button>
      </div>
      
      {mockCareerPlan.actionItems.map((item) => (
        <Card key={item.id}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center mt-1 ${
                  item.status === 'completed' ? 'bg-green-500' : 
                  item.status === 'in_progress' ? 'bg-blue-500' : 'bg-gray-300'
                }`}>
                  {item.status === 'completed' && <CheckCircle className="w-3 h-3 text-white" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  <p className="text-xs text-gray-400 mt-2">截止时间: {item.dueDate}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                  {item.priority === 'high' ? '高' : 
                   item.priority === 'medium' ? '中' : '低'}
                </span>
                <Button size="sm" variant="ghost">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'phases':
        return renderPhases();
      case 'goals':
        return renderGoals();
      case 'majors':
        return renderMajors();
      case 'actions':
        return renderActions();
      default:
        return renderOverview();
    }
  };

  return (
    <MainLayout userRole={UserRole.STUDENT}>
      <div className="space-y-6">
        {/* 页面标题 */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">职业规划</h1>
            <p className="text-gray-500">制定个人职业发展计划，探索未来方向</p>
          </div>
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>新建计划</span>
          </Button>
        </div>

        {/* 标签页导航 */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* 内容区域 */}
        {renderContent()}
      </div>
    </MainLayout>
  );
}