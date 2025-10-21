import { Navbar } from '@/components/layout/navbar';

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockUser = {
    role: 'teacher' as const,
    name: '李老师',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role={mockUser.role} userName={mockUser.name} />
      <main>{children}</main>
    </div>
  );
}
