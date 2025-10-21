import { Navbar } from '@/components/layout/navbar';

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockUser = {
    role: 'parent' as const,
    name: '张先生',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role={mockUser.role} userName={mockUser.name} />
      <main>{children}</main>
    </div>
  );
}
