import { Navbar } from '@/components/layout/navbar';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: 从认证系统获取实际用户信息
  const mockUser = {
    role: 'student' as const,
    name: '张三',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role={mockUser.role} userName={mockUser.name} />
      <main>{children}</main>
    </div>
  );
}
