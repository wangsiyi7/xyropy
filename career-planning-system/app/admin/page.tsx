import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChartComponent } from '@/components/charts/bar-chart';
import { LineChartComponent } from '@/components/charts/line-chart';
import { Users, GraduationCap, TrendingUp, BarChart3, School, Target } from 'lucide-react';

export default function AdminDashboard() {
  const gradeDistribution = [
    { name: '高一', value: 1350 },
    { name: '高二', value: 1280 },
    { name: '高三', value: 1250 },
  ];

  const subjectTrend = [
    { name: '9月', 语文: 78, 数学: 82, 英语: 80, 物理: 85 },
    { name: '10月', 语文: 80, 数学: 84, 英语: 82, 物理: 87 },
    { name: '11月', 语文: 82, 数学: 86, 英语: 83, 物理: 89 },
  ];

  const trendLines = [
    { dataKey: '语文', stroke: '#3B82F6', name: '语文' },
    { dataKey: '数学', stroke: '#10B981', name: '数学' },
    { dataKey: '英语', stroke: '#F59E0B', name: '英语' },
    { dataKey: '物理', stroke: '#EF4444', name: '物理' },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">数据大屏</h1>
        <p className="text-gray-600">大余中学职业规划系统 · 全校数据概览</p>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">在校学生总数</CardTitle>
            <Users className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3,880</div>
            <p className="text-xs mt-1 text-blue-100">三个年级 · 78个班级</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">测评完成率</CardTitle>
            <BarChart3 className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">78.5%</div>
            <p className="text-xs mt-1 text-green-100">高一年级最高 (92%)</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">合作高校数</CardTitle>
            <School className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45</div>
            <p className="text-xs mt-1 text-purple-100">江西省内重点高校</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">专业数据库</CardTitle>
            <Target className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,280</div>
            <p className="text-xs mt-1 text-yellow-100">覆盖13个学科门类</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>各年级人数分布</CardTitle>
            <CardDescription>2024-2025学年</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChartComponent data={gradeDistribution} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>全校成绩趋势</CardTitle>
            <CardDescription>各主要学科平均分变化</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChartComponent data={subjectTrend} lines={trendLines} />
          </CardContent>
        </Card>
      </div>

      {/* 选科分析 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>全校选科组合统计</CardTitle>
            <CardDescription>高一年级选科意向（共1350人）</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { combo: '物理 + 化学 + 生物', count: 486, percent: 36, popular: true },
                { combo: '物理 + 化学 + 地理', count: 324, percent: 24 },
                { combo: '物理 + 化学 + 政治', count: 216, percent: 16 },
                { combo: '历史 + 政治 + 地理', count: 189, percent: 14 },
                { combo: '物理 + 生物 + 地理', count: 81, percent: 6 },
                { combo: '其他组合', count: 54, percent: 4 },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.combo}</span>
                      {item.popular && <Badge variant="success">最热门</Badge>}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">
                      {item.count}人 ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.popular ? 'bg-green-600' : 'bg-blue-600'
                      }`}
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
            <CardTitle>专业类别倾向</CardTitle>
            <CardDescription>学生意向专业统计</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: '工学', count: 1580, color: 'bg-blue-500', percent: 41 },
                { name: '理学', count: 620, color: 'bg-green-500', percent: 16 },
                { name: '医学', count: 465, color: 'bg-red-500', percent: 12 },
                { name: '经济学', count: 387, color: 'bg-yellow-500', percent: 10 },
                { name: '文学', count: 310, color: 'bg-purple-500', percent: 8 },
                { name: '其他', count: 518, color: 'bg-gray-500', percent: 13 },
              ].map((cat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-gray-600">{cat.count}人</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${cat.color} rounded-full`}
                        style={{ width: `${cat.percent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 快速操作 */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>系统快捷功能</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: '数据分析', icon: BarChart3, link: '/admin/analytics' },
              { name: '用户管理', icon: Users, link: '/admin/users' },
              { name: '专业库管理', icon: GraduationCap, link: '/admin/majors' },
              { name: '系统设置', icon: TrendingUp, link: '/admin/settings' },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer transition-colors"
                >
                  <Icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-center">{item.name}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
