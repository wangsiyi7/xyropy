'use client'

import React from 'react'
import { LineChart } from '@/components/charts/LineChart'
import { BarChart } from '@/components/charts/BarChart'
import { PieChart } from '@/components/charts/PieChart'
import { RadarChart } from '@/components/charts/RadarChart'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

// 模拟数据
const mockData = {
  // 成绩趋势数据
  scoreTrend: [
    { month: '9月', score: 78 },
    { month: '10月', score: 82 },
    { month: '11月', score: 85 },
    { month: '12月', score: 88 },
    { month: '1月', score: 90 },
    { month: '2月', score: 87 }
  ],
  
  // 科目成绩数据
  subjectScores: [
    { subject: '语文', score: 85 },
    { subject: '数学', score: 92 },
    { subject: '英语', score: 78 },
    { subject: '物理', score: 88 },
    { subject: '化学', score: 90 },
    { subject: '生物', score: 82 }
  ],
  
  // 兴趣分布数据
  interestDistribution: [
    { name: '理科', value: 35 },
    { name: '文科', value: 25 },
    { name: '工科', value: 20 },
    { name: '医学', value: 12 },
    { name: '艺术', value: 8 }
  ],
  
  // 能力雷达图数据
  abilityRadar: [
    { subject: '逻辑思维', value: 85 },
    { subject: '语言表达', value: 78 },
    { subject: '空间想象', value: 92 },
    { subject: '记忆能力', value: 80 },
    { subject: '创新思维', value: 75 },
    { subject: '团队协作', value: 88 }
  ],
  
  // 专业选择趋势
  majorTrend: [
    { major: '计算机科学', count: 45 },
    { major: '临床医学', count: 38 },
    { major: '金融学', count: 32 },
    { major: '机械工程', count: 28 },
    { major: '法学', count: 25 },
    { major: '教育学', count: 22 }
  ]
}

export const DataVisualization = () => {
  return (
    <div className="space-y-6">
      {/* 成绩趋势 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          data={mockData.scoreTrend}
          title="成绩趋势"
          description="各月平均成绩变化"
          dataKey="score"
          xAxisKey="month"
          color="#3b82f6"
        />
        
        <BarChart
          data={mockData.subjectScores}
          title="各科成绩"
          description="本学期各科目成绩分布"
          dataKey="score"
          xAxisKey="subject"
          color="#10b981"
        />
      </div>
      
      {/* 兴趣和能力分析 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PieChart
          data={mockData.interestDistribution}
          title="兴趣分布"
          description="学生兴趣领域分布情况"
          dataKey="value"
          nameKey="name"
        />
        
        <RadarChart
          data={mockData.abilityRadar}
          title="能力雷达图"
          description="学生各项能力评估"
          dataKey="value"
          color="#8b5cf6"
        />
      </div>
      
      {/* 专业选择趋势 */}
      <div className="grid grid-cols-1 gap-6">
        <BarChart
          data={mockData.majorTrend}
          title="专业选择趋势"
          description="全校学生专业选择分布"
          dataKey="count"
          xAxisKey="major"
          color="#f59e0b"
          height={400}
        />
      </div>
      
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均成绩</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85.6</div>
            <p className="text-xs text-muted-foreground">
              较上月提升 2.3 分
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">班级排名</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              共 50 名学生
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">完成测评</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3/5</div>
            <p className="text-xs text-muted-foreground">
              还有 2 个待完成
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">推荐专业</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              基于测评结果
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}