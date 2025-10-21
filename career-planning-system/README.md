# 大余中学智能职业规划系统

## 项目概述

这是一个为江西省赣州市大余中学开发的智能职业规划系统，专门针对高一新生及全体高中生提供个性化职业规划服务。系统符合中国主流职业规划标准，支持长期动态管理，并与江西省高考政策深度结合。

## 技术架构

### 前端技术栈
- **框架**: Next.js 14+ (React 18+)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **图表库**: Recharts
- **UI组件**: Headless UI + 自定义组件

### 后端技术栈
- **数据库**: Supabase (PostgreSQL)
- **图数据库**: Neo4j
- **API**: Next.js API Routes + Supabase Edge Functions
- **认证**: Supabase Auth
- **文件存储**: Supabase Storage

### AI集成
- **主要模型**: OpenAI GPT-4
- **国内模型**: 通义千问、文心一言、智谱AI
- **模型管理**: 统一AI服务层，支持模型切换

## 系统角色

### 1. 学生角色
- 个人档案管理
- 职业探索
- 规划制定
- 学习记录

### 2. 教师角色
- 班级管理
- 教学支持
- 评估工具
- 家长沟通

### 3. 学校管理员角色
- 系统管理
- 数据分析
- 政策管理
- 报告生成

### 4. 家长角色
- 子女监控
- 沟通平台
- 资源获取

## 已实现功能

### ✅ 基础框架
- [x] Next.js + TypeScript + Tailwind CSS 项目架构
- [x] 响应式布局设计
- [x] 四角色权限体系
- [x] 用户认证系统（模拟）
- [x] 状态管理（Zustand）

### ✅ UI组件库
- [x] 基础UI组件（Button, Card, Input等）
- [x] 布局组件（Sidebar, Header, Layout）
- [x] 图表组件（LineChart, BarChart, PieChart, RadarChart）
- [x] 数据可视化面板

### ✅ 页面功能
- [x] 首页（产品介绍）
- [x] 登录页面
- [x] 注册页面
- [x] 仪表板页面（四角色差异化）
- [x] 个人档案页面

### ✅ 数据管理
- [x] 学生档案数据结构
- [x] 学术记录管理
- [x] 测评结果管理
- [x] 职业目标管理

### ✅ AI服务集成
- [x] OpenAI API集成
- [x] 国内大模型配置
- [x] 职业规划建议服务
- [x] 专业匹配分析服务

### ✅ 图数据库
- [x] Neo4j服务集成
- [x] 学生-专业关系图
- [x] 专业-职业关系图
- [x] 推荐算法基础

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # 仪表板页面
│   ├── login/            # 登录页面
│   ├── register/         # 注册页面
│   ├── profile/          # 个人档案页面
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 首页
├── components/            # 组件库
│   ├── ui/               # 基础UI组件
│   ├── layout/           # 布局组件
│   ├── charts/           # 图表组件
│   └── dashboard/        # 仪表板组件
├── lib/                  # 工具库
│   ├── supabase.ts       # Supabase配置
│   ├── ai.ts            # AI服务
│   ├── neo4j.ts         # Neo4j服务
│   └── utils.ts         # 工具函数
├── store/                # 状态管理
│   ├── auth.ts          # 认证状态
│   └── student.ts       # 学生状态
└── types/               # 类型定义
    └── index.ts         # 类型声明
```

## 环境配置

### 环境变量
创建 `.env.local` 文件并配置以下变量：

```env
# Supabase配置
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# OpenAI配置
OPENAI_API_KEY=your_openai_api_key

# 国内大模型配置
TONGYI_API_KEY=your_tongyi_api_key
WENXIN_API_KEY=your_wenxin_api_key
ZHIPU_API_KEY=your_zhipu_api_key

# Neo4j配置
NEO4J_URI=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_neo4j_password

# 应用配置
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=大余中学智能职业规划系统
```

## 开发指南

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 启动生产服务器
```bash
npm start
```

## 待实现功能

### 🔄 进行中
- [ ] Supabase数据库集成
- [ ] 真实用户认证
- [ ] 数据持久化

### 📋 待开发
- [ ] 测评系统实现
- [ ] 专业数据库建设
- [ ] 选科指导系统
- [ ] 教师管理功能
- [ ] 家长监控功能
- [ ] 报告生成系统
- [ ] 移动端适配

## 部署说明

### 开发环境
- Vercel (前端部署)
- Supabase (后端服务)
- Neo4j Aura (图数据库)

### 生产环境
- 阿里云/腾讯云 (国内部署)
- CDN加速
- 数据备份策略

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目维护者：大余中学教育信息化团队
- 邮箱：career@dayu.edu.cn
- 电话：0797-1234567

---

*本项目正在积极开发中，欢迎提出建议和反馈*