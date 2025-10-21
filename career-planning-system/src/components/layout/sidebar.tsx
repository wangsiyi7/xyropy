'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Users, 
  BarChart3, 
  Settings, 
  BookOpen, 
  Target,
  UserCheck,
  GraduationCap,
  TrendingUp,
  FileText,
  HelpCircle
} from 'lucide-react';
import { UserRole } from '@/types';

interface SidebarProps {
  userRole: UserRole;
  collapsed?: boolean;
}

const navigationItems = {
  [UserRole.STUDENT]: [
    { name: '首页', href: '/dashboard', icon: Home },
    { name: '我的画像', href: '/profile', icon: UserCheck },
    { name: '职业规划', href: '/career-plan', icon: Target },
    { name: '专业推荐', href: '/majors', icon: GraduationCap },
    { name: '选科指导', href: '/subject-selection', icon: BookOpen },
    { name: '学习记录', href: '/learning', icon: FileText },
  ],
  [UserRole.TEACHER]: [
    { name: '首页', href: '/dashboard', icon: Home },
    { name: '学生管理', href: '/students', icon: Users },
    { name: '班级分析', href: '/class-analysis', icon: BarChart3 },
    { name: '评估管理', href: '/assessments', icon: FileText },
    { name: '职业指导', href: '/career-guidance', icon: Target },
    { name: '数据报告', href: '/reports', icon: TrendingUp },
  ],
  [UserRole.ADMIN]: [
    { name: '首页', href: '/dashboard', icon: Home },
    { name: '用户管理', href: '/users', icon: Users },
    { name: '系统设置', href: '/settings', icon: Settings },
    { name: '数据管理', href: '/data', icon: BarChart3 },
    { name: 'AI配置', href: '/ai-config', icon: Target },
    { name: '系统监控', href: '/monitoring', icon: TrendingUp },
  ],
  [UserRole.PARENT]: [
    { name: '首页', href: '/dashboard', icon: Home },
    { name: '孩子信息', href: '/child', icon: UserCheck },
    { name: '学习进展', href: '/progress', icon: TrendingUp },
    { name: '职业规划', href: '/career-plan', icon: Target },
    { name: '家校沟通', href: '/communication', icon: FileText },
    { name: '帮助中心', href: '/help', icon: HelpCircle },
  ],
};

export function Sidebar({ userRole, collapsed = false }: SidebarProps) {
  const pathname = usePathname();
  const items = navigationItems[userRole] || [];

  return (
    <div className={cn(
      'flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="text-xl font-bold text-gray-900">大余中学</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className={cn(
          'flex items-center space-x-3',
          collapsed ? 'justify-center' : ''
        )}>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-700">用</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                用户名称
              </p>
              <p className="text-xs text-gray-500 truncate">
                {userRole === UserRole.STUDENT && '学生'}
                {userRole === UserRole.TEACHER && '教师'}
                {userRole === UserRole.ADMIN && '管理员'}
                {userRole === UserRole.PARENT && '家长'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}