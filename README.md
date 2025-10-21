# 大余中学智能职业规划系统

## 🎯 项目简介

这是为江西省赣州市大余中学定制开发的智能职业规划系统，采用 Next.js + TypeScript + Supabase + Neo4j 架构，为高中生提供科学、个性化的职业生涯规划服务。

**当前状态**: ✅ Phase 1 完成（基础UI框架）

## 📚 核心文档

- **[PRD_阶段性开发文档.md](./PRD_阶段性开发文档.md)** - 详细需求分析和开发规划
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - 项目总结和功能清单
- **[技术栈文档](./career-planning-system/docs/TECH_STACK.md)** - 技术架构详解
- **[部署指南](./career-planning-system/docs/DEPLOYMENT.md)** - 生产环境部署

## 🚀 快速开始

```bash
# 进入项目目录
cd career-planning-system

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问应用
open http://localhost:3000
```

## ✨ 核心功能

### 四角色系统
- **学生端**: 测评中心、专业探索、个人档案
- **教师端**: 班级管理、数据分析、学生指导
- **管理员端**: 数据大屏、系统管理、决策支持
- **家长端**: 子女概览、测评报告、家校沟通

### 智能化特性
- 5种科学测评（霍兰德、MBTI、多元智能等）
- AI驱动的专业匹配推荐
- Neo4j知识图谱职业路径规划
- 多维度数据可视化展示

## 📁 项目结构

```
/workspace/
├── career-planning-system/     # Next.js应用
│   ├── app/                   # 页面路由
│   ├── components/            # UI组件库
│   ├── lib/                   # 工具库
│   ├── types/                 # 类型定义
│   └── docs/                  # 技术文档
├── PRD_阶段性开发文档.md      # 产品需求
└── PROJECT_SUMMARY.md         # 项目总结
```

## 🛠️ 技术栈

- **前端**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **后端**: Supabase (PostgreSQL), Neo4j
- **可视化**: Recharts
- **AI**: OpenAI, 通义千问, 文心一言, 智谱AI

## 📊 已完成功能

- ✅ 完整的UI框架（12个页面）
- ✅ 15+可复用组件
- ✅ 数据可视化图表库
- ✅ 四角色权限系统
- ✅ AI模型多平台支持
- ✅ 完整技术文档

## 🎯 下一步计划

- Phase 2: 后端集成（Supabase + Neo4j）
- Phase 3: 核心业务功能开发
- Phase 4: AI功能集成
- Phase 5: 优化与上线

## 📞 联系方式

- 项目负责人: 待定
- 技术支持: 待定

---

**开发时间**: 2025-10-21  
**版本**: v0.1.0 (Phase 1)
