import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChartComponent } from '@/components/charts/bar-chart';
import { Users, FileText, TrendingUp, AlertCircle, BookOpen, MessageSquare } from 'lucide-react';

export default function TeacherDashboard() {
  const mockClassScores = [
    { name: '语文', value: 82 },
    { name: '数学', value: 88 },
    { name: '英语', value: 85 },
    { name: '物理', value: 90 },
    { name: '化学', value: 87 },
    { name: '生物', value: 83 },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">教师工作台</h1>
        <p className="text-gray-600">高一(3)班 · 班主任</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">班级人数</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50</div>
            <p className="text-xs text-gray-600 mt-1">男生28人 · 女生22人</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">待审阅报告</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-gray-600 mt-1">本周新增5份</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">班级平均分</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85.6</div>
            <p className="text-xs text-green-600 mt-1">↑ 较上次提升2.3分</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">需关注学生</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-600 mt-1">成绩波动或测评异常</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 主要内容区 */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>班级各科平均分</CardTitle>
              <CardDescription>最近一次月考数据</CardDescription>
            </CardHeader>
            <CardContent>
              <BarChartComponent data={mockClassScores} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>选科意向统计</CardTitle>
              <CardDescription>学生选科组合倾向</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { combo: '物理 + 化学 + 生物', count: 18, percent: 36 },
                  { combo: '物理 + 化学 + 地理', count: 12, percent: 24 },
                  { combo: '物理 + 化学 + 政治', count: 8, percent: 16 },
                  { combo: '历史 + 政治 + 地理', count: 7, percent: 14 },
                  { combo: '其他组合', count: 5, percent: 10 },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">{item.combo}</span>
                      <span className="text-sm text-gray-600">{item.count}人 ({item.percent}%)</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>专业意向分布</CardTitle>
              <CardDescription>学生目标专业类别</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: '工学', count: 25, color: 'bg-blue-100 text-blue-700' },
                  { name: '理学', count: 10, color: 'bg-green-100 text-green-700' },
                  { name: '医学', count: 8, color: 'bg-red-100 text-red-700' },
                  { name: '其他', count: 7, color: 'bg-gray-100 text-gray-700' },
                ].map((cat) => (
                  <div key={cat.name} className={`p-3 rounded-lg ${cat.color} text-center`}>
                    <div className="text-xl font-bold">{cat.count}</div>
                    <div className="text-xs mt-1">{cat.name}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧：待办与通知 */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                待办事项
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-l-4 border-red-500 pl-3 py-2">
                <p className="font-medium text-sm">审阅12份测评报告</p>
                <p className="text-xs text-gray-600 mt-1">截止时间：本周五</p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-3 py-2">
                <p className="font-medium text-sm">召开选科指导会</p>
                <p className="text-xs text-gray-600 mt-1">计划时间：下周三</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-3 py-2">
                <p className="font-medium text-sm">填写学生评语</p>
                <p className="text-xs text-gray-600 mt-1">期中评语录入</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>需关注学生</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: '王小明', issue: '成绩下滑明显', badge: 'destructive' },
                { name: '李华', issue: '测评结果矛盾', badge: 'warning' },
                { name: '陈红', issue: '选科犹豫不决', badge: 'outline' },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{student.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{student.issue}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    查看
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                家校沟通
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-medium text-sm">张三家长</p>
                  <span className="text-xs text-gray-500">2小时前</span>
                </div>
                <p className="text-xs text-gray-700">
                  老师您好，想咨询一下孩子的选科建议...
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-medium text-sm">李四家长</p>
                  <span className="text-xs text-gray-500">昨天</span>
                </div>
                <p className="text-xs text-gray-700">
                  孩子最近学习状态如何？
                </p>
              </div>
              <Button className="w-full" variant="outline">
                查看全部消息
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
