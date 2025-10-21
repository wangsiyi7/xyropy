'use client'

import React from 'react'
import { Bell, Search, User, LogOut, Settings } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/store/auth'

interface HeaderProps {
  className?: string
}

const Header = ({ className }: HeaderProps) => {
  const { user, logout } = useAuthStore()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <header className={`flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 ${className}`}>
      {/* 搜索栏 */}
      <div className="flex flex-1 items-center space-x-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索学生、专业、报告..."
            className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 右侧操作区 */}
      <div className="flex items-center space-x-4">
        {/* 通知 */}
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 text-xs text-white flex items-center justify-center">
            3
          </span>
        </Button>

        {/* 用户菜单 */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="h-4 w-4 text-gray-600" />
            </div>
            <div className="hidden md:block">
              <p className="font-medium text-gray-900">{user?.profile.name}</p>
              <p className="text-xs text-gray-500">
                {user?.role === 'student' && '学生'}
                {user?.role === 'teacher' && '教师'}
                {user?.role === 'admin' && '管理员'}
                {user?.role === 'parent' && '家长'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export { Header }