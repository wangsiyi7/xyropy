# 大余中学智能职业规划系统

## 项目简介

这是为江西省赣州市大余中学开发的智能职业规划系统，旨在为高中生提供科学、个性化的职业规划服务。系统集成了多维度测评、专业匹配、数据可视化和AI辅助等功能，支持学生、教师、管理员和家长四种角色。

## 技术栈

### 前端
- **框架**: Next.js 14+ (React 18+)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图表**: Recharts
- **组件**: 自定义UI组件库

### 后端
- **数据库**: Supabase (PostgreSQL)
- **图数据库**: Neo4j (预留)
- **认证**: Supabase Auth

### AI集成
- **国际模型**: OpenAI GPT-4
- **国内模型**: 
  - 阿里通义千问
  - 百度文心一言
  - 智谱AI (ChatGLM)
  - 腾讯混元

## 项目结构

```
career-planning-system/
├── app/                      # Next.js App Router
│   ├── student/             # 学生端页面
│   ├── teacher/             # 教师端页面
│   ├── admin/               # 管理员端页面
│   ├── parent/              # 家长端页面
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 首页（角色选择）
├── components/              # 组件
│   ├── ui/                  # 基础UI组件
│   ├── layout/              # 布局组件
│   └── charts/              # 图表组件
├── lib/                     # 工具函数和配置
│   ├── utils.ts             # 通用工具函数
│   ├── supabase.ts          # Supabase客户端
│   ├── ai-providers.ts      # AI模型适配器
│   └── neo4j.ts             # Neo4j客户端
├── types/                   # TypeScript类型定义
│   └── index.ts             # 核心类型
├── public/                  # 静态资源
└── .env.example             # 环境变量示例
```

## 快速开始

### 1. 安装依赖

```bash
cd career-planning-system
npm install
```

### 2. 配置环境变量

复制 `.env.example` 到 `.env.local` 并填写配置：

```bash
cp .env.example .env.local
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看应用。

## 功能模块

### 学生端
- ✅ 个人主页（成绩概览、测评进度）
- ✅ 测评中心（5种科学测评）
- ✅ 专业探索（匹配推荐、详细信息）
- ✅ 个人档案（成长画像、时间轴）
- ⏳ AI智能问答（待实现）

### 教师端
- ✅ 工作台（班级概览、待办事项）
- ✅ 学生管理（数据查看、报告审阅）
- ⏳ 数据分析（待实现）
- ⏳ 家校沟通（待实现）

### 管理员端
- ✅ 数据大屏（全校数据可视化）
- ✅ 选科统计（组合分布、趋势分析）
- ⏳ 用户管理（待实现）
- ⏳ 系统设置（待实现）

### 家长端
- ✅ 子女概览（成绩、测评、荣誉）
- ✅ 测评报告查看
- ✅ 学校通知
- ⏳ 家校沟通（待实现）

## 开发进度

### Phase 1: 基础UI框架 ✅
- [x] Next.js项目初始化
- [x] TypeScript + Tailwind CSS配置
- [x] 四角色页面布局
- [x] 基础组件库
- [x] 图表组件
- [x] Supabase配置预留
- [x] AI接口预留

### Phase 2: 后端集成 ⏳
- [ ] Supabase数据库Schema
- [ ] 用户认证系统
- [ ] Neo4j图数据库集成
- [ ] 基础API开发

### Phase 3: 核心功能 ⏳
- [ ] 测评系统实现
- [ ] 专业匹配算法
- [ ] 学生画像生成
- [ ] 数据可视化完善

### Phase 4: AI集成 ⏳
- [ ] 多模型适配器完善
- [ ] AI对话助手
- [ ] 智能报告生成

## 数据库设计

### Supabase (PostgreSQL)

核心表结构：

- `users` - 用户基础信息
- `students` - 学生详细信息
- `classes` - 班级信息
- `assessments` - 测评记录
- `majors` - 专业数据
- `universities` - 高校信息
- `subject_scores` - 学科成绩

### Neo4j (图数据库)

节点类型：
- Student（学生）
- Major（专业）
- Subject（学科）
- Career（职业）
- University（高校）

关系类型：
- INTERESTED_IN（兴趣）
- SUITABLE_FOR（适合）
- REQUIRES（要求）
- LEADS_TO（通向）

## 部署

### Vercel部署（推荐）

1. 推送代码到GitHub
2. 在Vercel中导入项目
3. 配置环境变量
4. 自动部署

### 自托管

```bash
npm run build
npm start
```

## 贡献指南

1. Fork本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 许可证

本项目专为大余中学定制开发，版权归属相关方所有。

## 联系方式

- 项目负责人: 待定
- 技术支持: 待定

---

**开发时间**: 2024-10-21
**版本**: v0.1.0 (Phase 1)
