import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Layout } from '@/components/layout/Layout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '大余中学智能职业规划系统',
  description: '为高中生提供个性化职业规划服务，基于科学的测评体系和江西省高考政策，帮助学生发现潜能，规划未来。',
  keywords: ['职业规划', '高中生', '测评', '高考', '专业选择', '大余中学'],
  authors: [{ name: '大余中学教育信息化团队' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  )
}