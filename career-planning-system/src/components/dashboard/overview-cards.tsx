'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, GraduationCap, Target, TrendingUp } from 'lucide-react';

interface OverviewCardsProps {
  userRole: string;
}

const studentCards = [
  {
    title: '我的画像',
    value: '85%',
    description: '画像完整度',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: '推荐专业',
    value: '12',
    description: '个专业推荐',
    icon: GraduationCap,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: '职业规划',
    value: '3',
    description: '个规划方案',
    icon: Target,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: '学习进展',
    value: '92%',
    description: '完成度',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

const teacherCards = [
  {
    title: '班级学生',
    value: '48',
    description: '名学生',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: '评估完成',
    value: '95%',
    description: '完成率',
    icon: GraduationCap,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: '职业指导',
    value: '23',
    description: '次指导',
    icon: Target,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: '班级排名',
    value: '第3名',
    description: '年级排名',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

const adminCards = [
  {
    title: '全校学生',
    value: '3,750',
    description: '名学生',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: '教师数量',
    value: '156',
    description: '名教师',
    icon: GraduationCap,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: '班级数量',
    value: '75',
    description: '个班级',
    icon: Target,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: '系统使用率',
    value: '98%',
    description: '活跃度',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

const parentCards = [
  {
    title: '孩子信息',
    value: '完整',
    description: '信息完整度',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: '学习进展',
    value: '优秀',
    description: '综合评价',
    icon: GraduationCap,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: '职业规划',
    value: '2',
    description: '个方案',
    icon: Target,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: '家校沟通',
    value: '15',
    description: '次沟通',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export function OverviewCards({ userRole }: OverviewCardsProps) {
  let cards = [];
  
  switch (userRole) {
    case 'student':
      cards = studentCards;
      break;
    case 'teacher':
      cards = teacherCards;
      break;
    case 'admin':
      cards = adminCards;
      break;
    case 'parent':
      cards = parentCards;
      break;
    default:
      cards = studentCards;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {card.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {card.value}
            </div>
            <p className="text-xs text-gray-500">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}