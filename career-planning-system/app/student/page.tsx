import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadarChartComponent } from '@/components/charts/radar-chart';
import { LineChartComponent } from '@/components/charts/line-chart';
import { Brain, TrendingUp, Target, Bell, Award } from 'lucide-react';

export default function StudentDashboard() {
  // 模拟数据
  const mockRadarData = [
    { subject: '语文', value: 85, fullMark: 100 },
    { subject: '数学', value: 92, fullMark: 100 },
    { subject: '英语', value: 88, fullMark: 100 },
    { subject: '物理', value: 95, fullMark: 100 },
    { subject: '化学', value: 90, fullMark: 100 },
    { subject: '生物', value: 87, fullMark: 100 },
  ];

  const mockTrendData = [
    { name: '第1次', 数学: 85, 物理: 88, 化学: 82 },
    { name: '第2次', 数学: 88, 物理: 90, 化学: 85 },
    { name: '第3次', 数学: 90, 物理: 92, 化学: 88 },
    { name: '第4次', 数学: 92, 物理: 95, 化学: 90 },
  ];

  const mockLines = [
    { dataKey: '数学', stroke: '#3B82F6', name: '数学' },
    { dataKey: '物理', stroke: '#10B981', name: '物理' },
    { dataKey: '化学', stroke: '#F59E0B', name: '化学' },
  ];

  return (
    <div className="container mx-auto p-6">
      {/* 欢迎区域 */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">欢迎回来，张三</h1>
        <p className="text-gray-600">高一(3)班 · 学号: 2024030115</p>
      </div>

      {/* 快捷操作卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">待完成测评</CardTitle>
            <Brain className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-600 mt-1">还有3项测评未完成</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">专业匹配度</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-gray-600 mt-1">与计算机科学匹配</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">年级排名</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-gray-600 mt-1">全年级1350人</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">竞赛获奖</CardTitle>
            <Award className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-600 mt-1">省级数学竞赛二等奖</p>
          </CardContent>
        </Card>
      </div>

      {/* 主要内容区 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：学科能力雷达图 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>学科能力分析</CardTitle>
              <CardDescription>最近一次综合测评结果</CardDescription>
            </CardHeader>
            <CardContent>
              <RadarChartComponent data={mockRadarData} />
              <div className="mt-4 flex gap-2 flex-wrap">
                <Badge variant="success">优势学科：物理、数学</Badge>
                <Badge variant="warning">需提升：生物</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>成绩趋势</CardTitle>
              <CardDescription>最近4次月考成绩变化</CardDescription>
            </CardHeader>
            <CardContent>
              <LineChartComponent data={mockTrendData} lines={mockLines} />
            </CardContent>
          </Card>
        </div>

        {/* 右侧：通知与推荐 */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                最新通知
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-3 py-2">
                <p className="font-medium text-sm">职业兴趣测评开放</p>
                <p className="text-xs text-gray-600 mt-1">请在本周五前完成霍兰德测评</p>
              </div>
              <div className="border-l-4 border-green-500 pl-3 py-2">
                <p className="font-medium text-sm">专业宣讲会</p>
                <p className="text-xs text-gray-600 mt-1">本周六将举办工科专业介绍会</p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-3 py-2">
                <p className="font-medium text-sm">选科指导</p>
                <p className="text-xs text-gray-600 mt-1">班主任将在下周进行一对一指导</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI推荐专业</CardTitle>
              <CardDescription>根据您的测评结果</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-semibold text-sm">计算机科学与技术</p>
                  <Badge variant="default">87%</Badge>
                </div>
                <p className="text-xs text-gray-600">南昌大学 · 工学</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-semibold text-sm">软件工程</p>
                  <Badge variant="success">85%</Badge>
                </div>
                <p className="text-xs text-gray-600">江西师范大学 · 工学</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-semibold text-sm">数据科学与大数据技术</p>
                  <Badge variant="outline">82%</Badge>
                </div>
                <p className="text-xs text-gray-600">江西财经大学 · 工学</p>
              </div>
              <Button className="w-full mt-4" variant="outline">
                查看更多推荐
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>建议选科组合</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Badge>物理</Badge>
                  <Badge>化学</Badge>
                  <Badge>生物</Badge>
                </div>
                <p className="text-xs text-gray-600">
                  该组合可报考98%的理工科专业，适合您的学科优势和职业倾向
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
