'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const studentProgressData = [
  { month: '1月', 学习能力: 75, 兴趣匹配: 68, 职业认知: 45 },
  { month: '2月', 学习能力: 78, 兴趣匹配: 72, 职业认知: 52 },
  { month: '3月', 学习能力: 82, 兴趣匹配: 75, 职业认知: 58 },
  { month: '4月', 学习能力: 85, 兴趣匹配: 78, 职业认知: 65 },
  { month: '5月', 学习能力: 88, 兴趣匹配: 82, 职业认知: 72 },
  { month: '6月', 学习能力: 90, 兴趣匹配: 85, 职业认知: 78 },
];

const majorDistributionData = [
  { name: '理工类', value: 35, color: '#8884d8' },
  { name: '文史类', value: 25, color: '#82ca9d' },
  { name: '经管类', value: 20, color: '#ffc658' },
  { name: '艺术类', value: 12, color: '#ff7300' },
  { name: '其他', value: 8, color: '#00ff00' },
];

const classComparisonData = [
  { name: '高一(1)班', 完成率: 95, 平均分: 85 },
  { name: '高一(2)班', 完成率: 92, 平均分: 82 },
  { name: '高一(3)班', 完成率: 88, 平均分: 78 },
  { name: '高一(4)班', 完成率: 90, 平均分: 80 },
  { name: '高一(5)班', 完成率: 85, 平均分: 75 },
];

const assessmentTrendData = [
  { month: '1月', 性格测试: 45, 兴趣测试: 38, 能力测试: 42 },
  { month: '2月', 性格测试: 52, 兴趣测试: 48, 能力测试: 50 },
  { month: '3月', 性格测试: 58, 兴趣测试: 55, 能力测试: 58 },
  { month: '4月', 性格测试: 65, 兴趣测试: 62, 能力测试: 65 },
  { month: '5月', 性格测试: 72, 兴趣测试: 68, 能力测试: 70 },
  { month: '6月', 性格测试: 78, 兴趣测试: 75, 能力测试: 78 },
];

export function StudentProgressChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>学习进展趋势</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={studentProgressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="学习能力" stroke="#8884d8" strokeWidth={2} />
            <Line type="monotone" dataKey="兴趣匹配" stroke="#82ca9d" strokeWidth={2} />
            <Line type="monotone" dataKey="职业认知" stroke="#ffc658" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function MajorDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>专业分布</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={majorDistributionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {majorDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function ClassComparisonChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>班级对比</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={classComparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="完成率" fill="#8884d8" />
            <Bar dataKey="平均分" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function AssessmentTrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>评估完成趋势</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={assessmentTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="性格测试" stackId="1" stroke="#8884d8" fill="#8884d8" />
            <Area type="monotone" dataKey="兴趣测试" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
            <Area type="monotone" dataKey="能力测试" stackId="1" stroke="#ffc658" fill="#ffc658" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}