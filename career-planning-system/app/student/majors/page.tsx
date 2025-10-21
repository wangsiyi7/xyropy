import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, GraduationCap, TrendingUp, Users, DollarSign } from 'lucide-react';

export default function MajorsPage() {
  const mockMajors = [
    {
      id: 1,
      name: '计算机科学与技术',
      university: '南昌大学',
      category: '工学',
      matchScore: 87,
      requiredSubjects: ['物理'],
      employmentRate: 95.8,
      averageSalary: 12000,
      description: '培养具有良好的科学素养，系统地掌握计算机科学与技术的基本理论、基本知识和基本技能的高级专门人才。',
    },
    {
      id: 2,
      name: '软件工程',
      university: '江西师范大学',
      category: '工学',
      matchScore: 85,
      requiredSubjects: ['物理'],
      employmentRate: 94.5,
      averageSalary: 11500,
      description: '培养掌握计算机软件开发的基本理论、知识、技能与方法，具备软件开发能力的应用型专门人才。',
    },
    {
      id: 3,
      name: '数据科学与大数据技术',
      university: '江西财经大学',
      category: '工学',
      matchScore: 82,
      requiredSubjects: ['物理'],
      employmentRate: 93.2,
      averageSalary: 13000,
      description: '培养具有大数据思维、应用能力和创新精神的复合型高级人才。',
    },
    {
      id: 4,
      name: '人工智能',
      university: '华东交通大学',
      category: '工学',
      matchScore: 80,
      requiredSubjects: ['物理'],
      employmentRate: 96.1,
      averageSalary: 14000,
      description: '培养掌握人工智能基本理论、方法和技术，具备AI系统设计与开发能力的人才。',
    },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">专业探索</h1>
        <p className="text-gray-600">发现适合你的大学专业，规划未来职业道路</p>
      </div>

      {/* 搜索和筛选 */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索专业名称..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              筛选条件
            </Button>
          </div>
          <div className="mt-4 flex gap-2 flex-wrap">
            <Badge variant="outline">工学</Badge>
            <Badge variant="outline">理学</Badge>
            <Badge variant="outline">文学</Badge>
            <Badge variant="outline">医学</Badge>
            <Badge variant="outline">经济学</Badge>
          </div>
        </CardContent>
      </Card>

      {/* 推荐专业 */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">为你推荐</h2>
        <div className="grid grid-cols-1 gap-4">
          {mockMajors.map((major) => (
            <Card key={major.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{major.name}</CardTitle>
                      <Badge variant="default" className="text-base px-3">
                        匹配度 {major.matchScore}%
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="h-4 w-4" />
                        {major.university}
                      </span>
                      <Badge variant="outline">{major.category}</Badge>
                      <span className="text-xs">
                        选考要求：{major.requiredSubjects.join('、')}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 mb-4">{major.description}</p>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-green-900">
                      {major.employmentRate}%
                    </div>
                    <div className="text-xs text-gray-600">就业率</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <DollarSign className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-blue-900">
                      ¥{major.averageSalary}
                    </div>
                    <div className="text-xs text-gray-600">平均月薪</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <Users className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-purple-900">320人</div>
                    <div className="text-xs text-gray-600">在读学长</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">查看详情</Button>
                  <Button variant="outline" className="flex-1">
                    加入意向
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 专业类别统计 */}
      <Card>
        <CardHeader>
          <CardTitle>专业类别分布</CardTitle>
          <CardDescription>江西省高校热门专业统计</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: '工学', count: 1250, color: 'bg-blue-100 text-blue-700' },
              { name: '理学', count: 680, color: 'bg-green-100 text-green-700' },
              { name: '医学', count: 420, color: 'bg-red-100 text-red-700' },
              { name: '文学', count: 560, color: 'bg-purple-100 text-purple-700' },
            ].map((category) => (
              <div
                key={category.name}
                className={`p-4 rounded-lg ${category.color} text-center`}
              >
                <div className="text-2xl font-bold">{category.count}</div>
                <div className="text-sm mt-1">{category.name}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
