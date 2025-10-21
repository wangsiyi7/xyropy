import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Users, Shield, Heart } from 'lucide-react';

export default function HomePage() {
  const roles = [
    {
      role: 'student',
      title: '学生登录',
      description: '查看测评、探索专业、规划未来',
      icon: GraduationCap,
      color: 'bg-blue-500',
    },
    {
      role: 'teacher',
      title: '教师登录',
      description: '管理学生、查看数据、指导规划',
      icon: Users,
      color: 'bg-green-500',
    },
    {
      role: 'admin',
      title: '管理员登录',
      description: '数据大屏、系统管理、决策支持',
      icon: Shield,
      color: 'bg-purple-500',
    },
    {
      role: 'parent',
      title: '家长登录',
      description: '关注成长、查看报告、家校沟通',
      icon: Heart,
      color: 'bg-pink-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            大余中学智能职业规划系统
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            基于AI的个性化职业生涯规划平台
          </p>
          <p className="text-sm text-gray-500">
            江西省赣州市大余中学 · 智慧教育 · 智能规划
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {roles.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.role} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/${item.role}`}>
                    <Button className="w-full">进入系统</Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-white rounded-lg shadow-sm p-6 max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">系统特色</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div>
                <h3 className="font-semibold text-blue-600 mb-2">🎯 智能测评</h3>
                <p className="text-sm text-gray-600">
                  多维度职业兴趣与能力测评
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-green-600 mb-2">📊 数据可视化</h3>
                <p className="text-sm text-gray-600">
                  直观的学生成长画像展示
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-purple-600 mb-2">🤖 AI助手</h3>
                <p className="text-sm text-gray-600">
                  个性化职业规划建议推送
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
