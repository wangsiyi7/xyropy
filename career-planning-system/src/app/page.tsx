'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth'
import { GraduationCap, Users, BookOpen, Target } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      title: '个性化测评',
      description: '基于科学的测评体系，全面了解学生的兴趣、能力和性格特点'
    },
    {
      icon: <Target className="h-8 w-8 text-green-600" />,
      title: '职业规划',
      description: '提供专业的职业规划建议，帮助学生明确未来发展方向'
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: '家校协作',
      description: '建立教师、家长、学生三方沟通平台，共同关注学生成长'
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-orange-600" />,
      title: '专业匹配',
      description: '结合江西省高考政策，为学生推荐最适合的专业和大学'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">大余中学</h1>
                  <p className="text-xs text-gray-500">智能职业规划系统</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.push('/login')}>
                登录
              </Button>
              <Button onClick={() => router.push('/register')}>
                注册
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main>
        {/* 英雄区域 */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              智能职业规划
              <span className="text-blue-600"> 引领未来</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              为高中生提供个性化职业规划服务，基于科学的测评体系和江西省高考政策，
              帮助学生发现潜能，规划未来，实现人生目标。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => router.push('/login')}>
                立即体验
              </Button>
              <Button variant="outline" size="lg">
                了解更多
              </Button>
            </div>
          </div>
        </section>

        {/* 功能特色 */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                系统特色功能
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                基于先进的教育理念和技术手段，为学生提供全方位的职业规划服务
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 统计数据 */}
        <section className="py-20 bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white mb-16">
              <h2 className="text-3xl font-bold mb-4">
                服务成果
              </h2>
              <p className="text-xl text-blue-100">
                自系统上线以来，已为众多学生提供专业服务
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-4xl font-bold mb-2">1,250+</div>
                <div className="text-blue-100">注册用户</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2,340+</div>
                <div className="text-blue-100">完成测评</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-blue-100">用户满意度</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-blue-100">班级覆盖</div>
              </div>
            </div>
          </div>
        </section>

        {/* 联系我们 */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              开始您的职业规划之旅
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              立即注册体验，让专业的职业规划服务帮助您发现潜能，规划未来
            </p>
            <Button size="lg" onClick={() => router.push('/register')}>
              立即注册
            </Button>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">大余中学</h3>
                  <p className="text-sm text-gray-400">智能职业规划系统</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                为高中生提供专业的职业规划服务，助力学生实现人生目标。
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">关于我们</a></li>
                <li><a href="#" className="hover:text-white">服务介绍</a></li>
                <li><a href="#" className="hover:text-white">帮助中心</a></li>
                <li><a href="#" className="hover:text-white">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">服务支持</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">技术支持</a></li>
                <li><a href="#" className="hover:text-white">用户手册</a></li>
                <li><a href="#" className="hover:text-white">常见问题</a></li>
                <li><a href="#" className="hover:text-white">意见反馈</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">联系信息</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>地址：江西省赣州市大余县</p>
                <p>电话：0797-1234567</p>
                <p>邮箱：career@dayu.edu.cn</p>
                <p>邮编：341500</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 大余中学智能职业规划系统. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}