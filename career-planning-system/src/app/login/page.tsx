'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useAuthStore } from '@/store/auth'
import { UserRole, SubRole } from '@/types'
import { GraduationCap, Eye, EyeOff } from 'lucide-react'

const LoginPage = () => {
  const router = useRouter()
  const { login, isLoading, error } = useAuthStore()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: UserRole.STUDENT,
    subRole: SubRole.FRESHMAN
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(formData.email, formData.password)
    router.push('/dashboard')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">大余中学</h1>
          <p className="text-gray-600">智能职业规划系统</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>登录系统</CardTitle>
            <CardDescription>
              请输入您的账号信息以访问系统
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 角色选择 */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">身份类型</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value={UserRole.STUDENT}>学生</option>
                  <option value={UserRole.TEACHER}>教师</option>
                  <option value={UserRole.ADMIN}>管理员</option>
                  <option value={UserRole.PARENT}>家长</option>
                </select>
              </div>

              {/* 细分角色选择 */}
              {formData.role === UserRole.STUDENT && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">年级</label>
                  <select
                    name="subRole"
                    value={formData.subRole}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value={SubRole.FRESHMAN}>高一</option>
                    <option value={SubRole.SOPHOMORE}>高二</option>
                    <option value={SubRole.JUNIOR}>高三</option>
                  </select>
                </div>
              )}

              {/* 邮箱输入 */}
              <Input
                label="邮箱地址"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="请输入您的邮箱"
                required
              />

              {/* 密码输入 */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">密码</label>
                <div className="relative">
                  <Input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="请输入您的密码"
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* 错误信息 */}
              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                  {error}
                </div>
              )}

              {/* 登录按钮 */}
              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? '登录中...' : '登录'}
              </Button>
            </form>

            {/* 其他操作 */}
            <div className="mt-6 text-center space-y-2">
              <Link
                href="/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-500"
              >
                忘记密码？
              </Link>
              <div className="text-sm text-gray-600">
                还没有账号？{' '}
                <Link
                  href="/register"
                  className="text-blue-600 hover:text-blue-500"
                >
                  立即注册
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 系统信息 */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>© 2024 大余中学智能职业规划系统</p>
          <p>技术支持：教育信息化团队</p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage