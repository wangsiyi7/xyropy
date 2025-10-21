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

const RegisterPage = () => {
  const router = useRouter()
  const { register, isLoading, error } = useAuthStore()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    role: UserRole.STUDENT,
    subRole: SubRole.FRESHMAN,
    phone: '',
    idNumber: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('密码确认不匹配')
      return
    }
    
    await register(formData.email, formData.password, formData.role, formData.subRole)
    router.push('/dashboard')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">大余中学</h1>
          <p className="text-gray-600">智能职业规划系统 - 用户注册</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>创建新账号</CardTitle>
            <CardDescription>
              请填写以下信息完成账号注册
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 角色选择 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              {/* 基本信息 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="姓名"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="请输入您的姓名"
                  required
                />

                <Input
                  label="手机号码"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="请输入手机号码"
                  required
                />
              </div>

              {/* 学生专用字段 */}
              {formData.role === UserRole.STUDENT && (
                <Input
                  label="身份证号"
                  name="idNumber"
                  type="text"
                  value={formData.idNumber}
                  onChange={handleInputChange}
                  placeholder="请输入身份证号"
                  required
                />
              )}

              {/* 账号信息 */}
              <div className="space-y-4">
                <Input
                  label="邮箱地址"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="请输入邮箱地址"
                  required
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">密码</label>
                  <div className="relative">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="请输入密码"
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

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">确认密码</label>
                  <div className="relative">
                    <Input
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="请再次输入密码"
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* 错误信息 */}
              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                  {error}
                </div>
              )}

              {/* 注册按钮 */}
              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? '注册中...' : '创建账号'}
              </Button>
            </form>

            {/* 其他操作 */}
            <div className="mt-6 text-center">
              <div className="text-sm text-gray-600">
                已有账号？{' '}
                <Link
                  href="/login"
                  className="text-blue-600 hover:text-blue-500"
                >
                  立即登录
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

export default RegisterPage