'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';
import { Bell, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  role: UserRole;
  userName: string;
}

export function Navbar({ role, userName }: NavbarProps) {
  const pathname = usePathname();

  const getRoleNavItems = () => {
    switch (role) {
      case 'student':
        return [
          { href: '/student', label: '首页' },
          { href: '/student/assessments', label: '测评中心' },
          { href: '/student/majors', label: '专业探索' },
          { href: '/student/profile', label: '个人档案' },
        ];
      case 'teacher':
        return [
          { href: '/teacher', label: '工作台' },
          { href: '/teacher/students', label: '学生管理' },
          { href: '/teacher/analytics', label: '数据分析' },
          { href: '/teacher/reports', label: '测评报告' },
        ];
      case 'admin':
        return [
          { href: '/admin', label: '数据大屏' },
          { href: '/admin/analytics', label: '数据分析' },
          { href: '/admin/users', label: '用户管理' },
          { href: '/admin/settings', label: '系统设置' },
        ];
      case 'parent':
        return [
          { href: '/parent', label: '首页' },
          { href: '/parent/child', label: '子女概览' },
          { href: '/parent/reports', label: '测评报告' },
          { href: '/parent/communication', label: '家校沟通' },
        ];
      default:
        return [];
    }
  };

  const navItems = getRoleNavItems();

  const getRoleDisplay = () => {
    const roleMap = {
      student: '学生',
      teacher: '教师',
      admin: '管理员',
      parent: '家长',
    };
    return roleMap[role];
  };

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex">
            <div className="flex flex-shrink-0 items-center">
              <Link href={`/${role}`} className="text-xl font-bold text-blue-600">
                大余中学职业规划系统
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium',
                    pathname === item.href
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-900">{userName}</div>
                <div className="text-gray-500">{getRoleDisplay()}</div>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
