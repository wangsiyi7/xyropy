import { Navbar } from '@/components/layout/navbar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockUser = {
    role: 'admin' as const,
    name: '王主任',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role={mockUser.role} userName={mockUser.name} />
      <main>{children}</main>
    </div>
  );
}
