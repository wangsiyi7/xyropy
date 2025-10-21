'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  User, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Users, 
  GraduationCap,
  Target,
  FileText,
  Home
} from 'lucide-react'
import { useAuthStore } from '@/store/auth'
import { UserRole } from '@/types'

interface SidebarProps {
  className?: string
}

const Sidebar = ({ className }: SidebarProps) => {
  const pathname = usePathname()
  const { user } = useAuthStore()

  // 根据用户角色显示不同的菜单项
  const getMenuItems = () => {
    if (!user) return []

    const commonItems = [
      { href: '/dashboard', label: '仪表板', icon: Home },
      { href: '/profile', label: '个人档案', icon: User }
    ]

    switch (user.role) {
      case UserRole.STUDENT:
        return [
          ...commonItems,
          { href: '/assessments', label: '测评中心', icon: FileText },
          { href: '/career-planning', label: '职业规划', icon: Target },
          { href: '/academic-records', label: '学习记录', icon: BookOpen },
          { href: '/majors', label: '专业探索', icon: GraduationCap }
        ]
      
      case UserRole.TEACHER:
        return [
          ...commonItems,
          { href: '/students', label: '学生管理', icon: Users },
          { href: '/assessments', label: '测评管理', icon: FileText },
          { href: '/reports', label: '分析报告', icon: BarChart3 },
          { href: '/majors', label: '专业信息', icon: GraduationCap }
        ]
      
      case UserRole.ADMIN:
        return [
          ...commonItems,
          { href: '/users', label: '用户管理', icon: Users },
          { href: '/analytics', label: '数据分析', icon: BarChart3 },
          { href: '/settings', label: '系统设置', icon: Settings },
          { href: '/majors', label: '专业管理', icon: GraduationCap }
        ]
      
      case UserRole.PARENT:
        return [
          ...commonItems,
          { href: '/child-profile', label: '子女档案', icon: User },
          { href: '/child-progress', label: '学习进度', icon: BookOpen },
          { href: '/communication', label: '家校沟通', icon: Users }
        ]
      
      default:
        return commonItems
    }
  }

  const menuItems = getMenuItems()

  return (
    <div className={cn('flex h-full w-64 flex-col bg-white border-r border-gray-200', className)}>
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">职业规划系统</h1>
            <p className="text-xs text-gray-500">大余中学</p>
          </div>
        </div>
      </div>

      {/* 用户信息 */}
      {user && (
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{user.profile.name}</p>
              <p className="text-xs text-gray-500">
                {user.role === UserRole.STUDENT && '学生'}
                {user.role === UserRole.TEACHER && '教师'}
                {user.role === UserRole.ADMIN && '管理员'}
                {user.role === UserRole.PARENT && '家长'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 导航菜单 */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* 底部信息 */}
      <div className="px-6 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          版本 1.0.0
        </p>
      </div>
    </div>
  )
}

export { Sidebar }