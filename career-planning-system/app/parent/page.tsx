import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadarChartComponent } from '@/components/charts/radar-chart';
import { LineChartComponent } from '@/components/charts/line-chart';
import { User, Award, Bell, MessageSquare } from 'lucide-react';

export default function ParentDashboard() {
  const mockRadarData = [
    { subject: '语文', value: 85, fullMark: 100 },
    { subject: '数学', value: 92, fullMark: 100 },
    { subject: '英语', value: 88, fullMark: 100 },
    { subject: '物理', value: 95, fullMark: 100 },
    { subject: '化学', value: 90, fullMark: 100 },
    { subject: '生物', value: 87, fullMark: 100 },
  ];

  const mockTrendData = [
    { name: '月考1', 总分: 520, 班级均分: 495 },
    { name: '月考2', 总分: 535, 班级均分: 500 },
    { name: '月考3', 总分: 548, 班级均分: 505 },
    { name: '月考4', 总分: 560, 班级均分: 510 },
  ];

  const trendLines = [
    { dataKey: '总分', stroke: '#3B82F6', name: '孩子总分' },
    { dataKey: '班级均分', stroke: '#10B981', name: '班级均分' },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">家长中心</h1>
        <p className="text-gray-600">关注孩子成长，参与生涯规划</p>
      </div>

      {/* 子女概览卡片 */}
      <Card className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">张三</CardTitle>
              <CardDescription className="text-base">
                高一(3)班 · 学号: 2024030115
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-blue-700">28</div>
              <div className="text-xs text-gray-600 mt-1">年级排名</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-green-700">560</div>
              <div className="text-xs text-gray-600 mt-1">最近总分</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-purple-700">87%</div>
              <div className="text-xs text-gray-600 mt-1">专业匹配度</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-yellow-700">3/5</div>
              <div className="text-xs text-gray-600 mt-1">测评完成</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：学业数据 */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>学科能力雷达图</CardTitle>
              <CardDescription>最近一次综合测评</CardDescription>
            </CardHeader>
            <CardContent>
              <RadarChartComponent data={mockRadarData} />
              <div className="mt-4 flex gap-2 flex-wrap justify-center">
                <Badge variant="success">优势学科：物理、数学</Badge>
                <Badge variant="warning">需提升：生物</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>成绩趋势对比</CardTitle>
              <CardDescription>孩子成绩与班级平均分对比</CardDescription>
            </CardHeader>
            <CardContent>
              <LineChartComponent data={mockTrendData} lines={trendLines} />
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-900">
                  <strong>趋势分析：</strong>孩子成绩呈稳定上升趋势，且持续高于班级平均分，
                  表现优异。建议继续保持学习状态，适当关注薄弱科目。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>测评报告</CardTitle>
              <CardDescription>孩子已完成的测评列表</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    name: '霍兰德职业兴趣测评',
                    date: '2024-10-15',
                    result: '研究型(I) - 适合科研与技术工作',
                    status: 'completed',
                  },
                  {
                    name: 'MBTI性格测试',
                    date: '进行中',
                    result: '已完成60%',
                    status: 'in_progress',
                  },
                  {
                    name: '多元智能测评',
                    date: '未开始',
                    result: '待完成',
                    status: 'pending',
                  },
                ].map((report, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-sm">{report.name}</h4>
                      {report.status === 'completed' && (
                        <Badge variant="success">已完成</Badge>
                      )}
                      {report.status === 'in_progress' && (
                        <Badge variant="warning">进行中</Badge>
                      )}
                      {report.status === 'pending' && (
                        <Badge variant="outline">未开始</Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{report.date}</p>
                    <p className="text-sm text-gray-700">{report.result}</p>
                    {report.status === 'completed' && (
                      <Button size="sm" variant="outline" className="mt-2">
                        查看详细报告
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧：通知与建议 */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                学校通知
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-3 py-2">
                <p className="font-medium text-sm">家长会通知</p>
                <p className="text-xs text-gray-600 mt-1">
                  本周六上午9:00，高一年级家长会
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-3 py-2">
                <p className="font-medium text-sm">选科指导讲座</p>
                <p className="text-xs text-gray-600 mt-1">
                  下周三晚上，线上选科政策解读
                </p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-3 py-2">
                <p className="font-medium text-sm">职业体验活动</p>
                <p className="text-xs text-gray-600 mt-1">
                  11月组织企业参观活动
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                孩子荣誉
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">数学竞赛省二等奖</p>
                    <p className="text-xs text-gray-600 mt-1">
                      2024年江西省高中数学联赛
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">物理竞赛市一等奖</p>
                    <p className="text-xs text-gray-600 mt-1">
                      2024年赣州市物理竞赛
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI推荐专业</CardTitle>
              <CardDescription>根据孩子的测评结果</CardDescription>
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
              <Button className="w-full mt-2" variant="outline">
                查看全部推荐
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                与老师沟通
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium mb-1">班主任：李老师</p>
                <p className="text-xs text-gray-600 mb-2">最后回复：2小时前</p>
                <Button size="sm" className="w-full">
                  发送消息
                </Button>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium mb-1">生涯规划教师</p>
                <p className="text-xs text-gray-600 mb-2">预约一对一咨询</p>
                <Button size="sm" variant="outline" className="w-full">
                  预约咨询
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
