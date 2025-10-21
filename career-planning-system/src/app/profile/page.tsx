'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UserRole } from '@/types';
import { 
  User, 
  Brain, 
  Heart, 
  Target, 
  BookOpen, 
  Edit,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

// 模拟学生画像数据
const mockProfile = {
  basicInfo: {
    name: '张小明',
    studentId: '2024001',
    grade: 1,
    className: '高一(1)班',
    gender: '男',
    age: 16,
    admissionYear: 2024,
  },
  personality: {
    type: 'ENFP',
    description: '热情、富有想象力、善于交际',
    traits: ['外向', '直觉', '情感', '感知'],
    strengths: ['创造力强', '善于沟通', '适应性强', '乐观积极'],
    weaknesses: ['容易分心', '缺乏耐心', '过于理想化'],
  },
  interests: {
    primary: ['艺术设计', '心理学', '教育学'],
    secondary: ['音乐', '写作', '摄影'],
    careerAreas: ['创意设计', '教育咨询', '心理咨询'],
  },
  abilities: {
    academic: {
      chinese: 85,
      math: 78,
      english: 92,
      physics: 70,
      chemistry: 75,
      biology: 88,
      history: 90,
      geography: 82,
      politics: 85,
    },
    skills: ['沟通表达', '创意设计', '团队合作', '问题解决'],
    learningStyle: '视觉型学习者',
  },
  careerReadiness: {
    score: 75,
    level: '良好',
    areas: {
      selfAwareness: 80,
      careerExploration: 70,
      decisionMaking: 75,
      goalSetting: 80,
    },
  },
  recommendations: {
    majors: [
      { name: '心理学', match: 95, reason: '符合您的性格特点和兴趣倾向' },
      { name: '教育学', match: 90, reason: '结合您的沟通能力和教育兴趣' },
      { name: '艺术设计', match: 88, reason: '发挥您的创造力和艺术天赋' },
      { name: '新闻传播', match: 85, reason: '利用您的表达能力和社交技能' },
    ],
    careers: [
      { name: '心理咨询师', match: 92, description: '帮助他人解决心理问题' },
      { name: '教育工作者', match: 88, description: '培养下一代人才' },
      { name: '创意设计师', match: 85, description: '创造有意义的视觉作品' },
      { name: '媒体工作者', match: 82, description: '传播有价值的信息' },
    ],
  },
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: '概览', icon: User },
    { id: 'personality', label: '性格分析', icon: Brain },
    { id: 'interests', label: '兴趣特长', icon: Heart },
    { id: 'abilities', label: '能力评估', icon: Target },
    { id: 'recommendations', label: '推荐建议', icon: BookOpen },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* 基本信息 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>基本信息</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-500">姓名</p>
              <p className="font-medium">{mockProfile.basicInfo.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">学号</p>
              <p className="font-medium">{mockProfile.basicInfo.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">班级</p>
              <p className="font-medium">{mockProfile.basicInfo.className}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">年龄</p>
              <p className="font-medium">{mockProfile.basicInfo.age}岁</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 画像完整度 */}
      <Card>
        <CardHeader>
          <CardTitle>画像完整度</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">整体完成度</span>
              <span className="text-sm text-gray-500">85%</span>
            </div>
            <Progress value={85} className="h-2" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>基本信息</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>性格测试</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>兴趣评估</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <span>能力测试</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 职业准备度 */}
      <Card>
        <CardHeader>
          <CardTitle>职业准备度</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {mockProfile.careerReadiness.score}
              </div>
              <p className="text-sm text-gray-500">综合评分</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(mockProfile.careerReadiness.areas).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize">{key}</span>
                    <span>{value}%</span>
                  </div>
                  <Progress value={value} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPersonality = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>性格类型</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {mockProfile.personality.type}
            </div>
            <p className="text-lg text-gray-600 mb-4">
              {mockProfile.personality.description}
            </p>
            <div className="flex justify-center space-x-2">
              {mockProfile.personality.traits.map((trait, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">优势特质</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {mockProfile.personality.strengths.map((strength, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-orange-600">改进空间</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {mockProfile.personality.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-orange-500" />
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderInterests = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-blue-600">主要兴趣</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockProfile.interests.primary.map((interest, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">次要兴趣</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockProfile.interests.secondary.map((interest, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-purple-600">职业领域</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockProfile.interests.careerAreas.map((area, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAbilities = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>学科能力</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(mockProfile.abilities.academic).map(([subject, score]) => (
              <div key={subject} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="capitalize">{subject}</span>
                  <span>{score}分</span>
                </div>
                <Progress value={score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>核心技能</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {mockProfile.abilities.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>学习风格</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {mockProfile.abilities.learningStyle}
              </div>
              <p className="text-sm text-gray-500">
                您更适合通过视觉方式学习新知识
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderRecommendations = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>推荐专业</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockProfile.recommendations.majors.map((major, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{major.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{major.reason}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{major.match}%</div>
                  <div className="text-sm text-gray-500">匹配度</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>推荐职业</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockProfile.recommendations.careers.map((career, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{career.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{career.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{career.match}%</div>
                  <div className="text-sm text-gray-500">匹配度</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'personality':
        return renderPersonality();
      case 'interests':
        return renderInterests();
      case 'abilities':
        return renderAbilities();
      case 'recommendations':
        return renderRecommendations();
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
            <h1 className="text-2xl font-bold text-gray-900">我的画像</h1>
            <p className="text-gray-500">了解自己的性格、兴趣和能力特点</p>
          </div>
          <Button className="flex items-center space-x-2">
            <Edit className="w-4 h-4" />
            <span>编辑信息</span>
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