import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RadarChartComponent } from '@/components/charts/radar-chart';
import { User, Mail, Phone, Calendar, Award, Target } from 'lucide-react';

export default function ProfilePage() {
  const mockRadarData = [
    { subject: '语言智能', value: 75, fullMark: 100 },
    { subject: '数理智能', value: 92, fullMark: 100 },
    { subject: '空间智能', value: 68, fullMark: 100 },
    { subject: '运动智能', value: 55, fullMark: 100 },
    { subject: '音乐智能', value: 60, fullMark: 100 },
    { subject: '人际智能', value: 70, fullMark: 100 },
    { subject: '内省智能', value: 80, fullMark: 100 },
    { subject: '自然智能', value: 65, fullMark: 100 },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">个人档案</h1>
        <p className="text-gray-600">我的成长画像与生涯规划</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：基本信息 */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-blue-600" />
              </div>
              <CardTitle>张三</CardTitle>
              <CardDescription>高一(3)班</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">学号：</span>
                <span className="font-medium">2024030115</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">邮箱：</span>
                <span className="font-medium">zhangsan@example.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">电话：</span>
                <span className="font-medium">138****5678</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">入学年份：</span>
                <span className="font-medium">2024年</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                荣誉奖项
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-l-4 border-yellow-500 pl-3 py-2">
                <p className="font-medium text-sm">数学竞赛省二等奖</p>
                <p className="text-xs text-gray-600 mt-1">2024年江西省高中数学联赛</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-3 py-2">
                <p className="font-medium text-sm">物理竞赛市一等奖</p>
                <p className="text-xs text-gray-600 mt-1">2024年赣州市物理竞赛</p>
              </div>
              <div className="border-l-4 border-green-500 pl-3 py-2">
                <p className="font-medium text-sm">三好学生</p>
                <p className="text-xs text-gray-600 mt-1">2023-2024学年</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                生涯目标
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2 flex-wrap">
                <Badge>计算机科学</Badge>
                <Badge>人工智能</Badge>
                <Badge>软件工程</Badge>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                短期目标：保持理科成绩优势，提升文科薄弱科目
              </p>
              <p className="text-sm text-gray-600">
                中期目标：考入985/211高校计算机相关专业
              </p>
              <p className="text-sm text-gray-600">
                长期目标：成为AI领域的研发工程师
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 右侧：详细数据 */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>多元智能分析</CardTitle>
              <CardDescription>基于加德纳多元智能理论测评</CardDescription>
            </CardHeader>
            <CardContent>
              <RadarChartComponent data={mockRadarData} />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">优势智能</p>
                  <p className="text-xs text-gray-600 mt-1">数理逻辑智能、内省智能</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm font-medium text-yellow-900">待发展智能</p>
                  <p className="text-xs text-gray-600 mt-1">运动智能、音乐智能</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>职业兴趣类型（霍兰德）</CardTitle>
              <CardDescription>最近测评：2024-10-15</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-700">85</div>
                  <div className="text-sm text-gray-600 mt-1">研究型 (I)</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-700">72</div>
                  <div className="text-sm text-gray-600 mt-1">现实型 (R)</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-700">68</div>
                  <div className="text-sm text-gray-600 mt-1">常规型 (C)</div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>类型解读：</strong>您倾向于研究型职业，喜欢探索、分析和解决问题。
                  适合从事科研、工程、技术等领域的工作。计算机科学、数据分析等专业非常适合您。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>性格类型（MBTI）</CardTitle>
              <CardDescription>测评进度：60%（待完成）</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-8">
              <p className="text-gray-500">请完成MBTI测评以查看结果</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>成长时间轴</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: '2024-10', event: '完成霍兰德职业兴趣测评', type: 'assessment' },
                  { date: '2024-09', event: '获得数学竞赛省二等奖', type: 'award' },
                  { date: '2024-09', event: '加入学校机器人社团', type: 'activity' },
                  { date: '2024-08', event: '参加暑期编程训练营', type: 'practice' },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-blue-600 rounded-full" />
                      {index < 3 && <div className="w-0.5 h-full bg-gray-300 mt-1" />}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="text-sm font-medium text-gray-900">{item.event}</div>
                      <div className="text-xs text-gray-500 mt-1">{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
