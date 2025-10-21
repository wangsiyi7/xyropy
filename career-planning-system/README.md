# 大余中学智能职业规划系统

## 项目简介

这是一个专为江西省赣州市大余中学开发的智能职业规划系统，旨在为高中学生（特别是高一新生）提供定制化的职业规划服务。系统结合了现代Web技术和AI能力，为学生、教师、家长和学校管理员提供全方位的职业规划支持。

## 技术栈

### 前端
- **Next.js 15** - React全栈框架
- **TypeScript** - 类型安全的JavaScript
- **Tailwind CSS** - 实用优先的CSS框架
- **Lucide React** - 现代化图标库
- **Recharts** - 数据可视化图表库

### 后端
- **Supabase** - 开源Firebase替代方案
- **Neo4j** - 图数据库
- **OpenAI API** - AI能力集成
- **国内大模型** - 通义千问、文心一言、智谱AI

### 开发工具
- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **TypeScript** - 静态类型检查

## 功能特性

### 核心功能
- 🎯 **学生画像系统** - 动态建立学生个人档案
- 📊 **数据可视化** - 直观的数据展示和分析
- 🤖 **AI智能推荐** - 基于AI的专业和职业推荐
- 📈 **职业规划引擎** - 个性化职业发展路径
- 👥 **多角色支持** - 学生、教师、管理员、家长

### 用户角色
1. **学生** - 核心用户，进行职业探索和规划
2. **教师** - 指导者，管理学生和提供建议
3. **学校管理员** - 系统管理者，全局数据监控
4. **家长** - 监督者，了解孩子发展情况

### 细分角色
- 班主任、学科教师、年级主任
- 心理教师、升学指导
- 系统管理员、数据管理员

## 项目结构

```
career-planning-system/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # 认证相关页面
│   │   ├── dashboard/         # 仪表板
│   │   ├── profile/           # 学生画像
│   │   ├── career-plan/       # 职业规划
│   │   └── globals.css        # 全局样式
│   ├── components/            # React组件
│   │   ├── ui/               # 基础UI组件
│   │   ├── layout/           # 布局组件
│   │   └── dashboard/        # 仪表板组件
│   ├── lib/                  # 工具库
│   │   ├── supabase/         # Supabase配置
│   │   ├── neo4j/            # Neo4j配置
│   │   ├── ai/               # AI服务
│   │   └── utils.ts          # 工具函数
│   └── types/                # TypeScript类型定义
├── public/                   # 静态资源
├── .env.local.example        # 环境变量示例
└── README.md                # 项目说明
```

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn
- Supabase账户
- Neo4j数据库（可选）

### 安装依赖
```bash
npm install
```

### 环境配置
1. 复制环境变量文件：
```bash
cp .env.local.example .env.local
```

2. 配置环境变量：
```env
# Supabase配置
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Neo4j配置
NEO4J_URI=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_neo4j_password

# AI配置
OPENAI_API_KEY=your_openai_api_key
TONGYI_API_KEY=your_tongyi_api_key
WENXIN_API_KEY=your_wenxin_api_key
ZHIPU_API_KEY=your_zhipu_api_key
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 开发计划

### 第一阶段：基础框架（已完成）
- [x] 项目初始化和依赖安装
- [x] 基础UI组件库
- [x] 用户认证系统框架
- [x] 多角色页面布局
- [x] 基础路由和导航

### 第二阶段：核心功能（进行中）
- [ ] 学生画像系统
- [ ] 职业规划引擎
- [ ] 数据可视化面板
- [ ] 评估系统

### 第三阶段：AI集成
- [ ] OpenAI API集成
- [ ] 国内大模型集成
- [ ] 智能推荐系统
- [ ] Neo4j图数据库

### 第四阶段：定制化部署
- [ ] 大余中学定制化配置
- [ ] 生产环境部署
- [ ] 用户培训和支持

## 主要页面

### 学生端
- **仪表板** - 个人数据概览和快速操作
- **我的画像** - 性格、兴趣、能力分析
- **职业规划** - 发展路径和目标设定
- **专业推荐** - AI推荐的专业和院校
- **选科指导** - 3+1+2模式选科建议

### 教师端
- **学生管理** - 班级学生信息管理
- **班级分析** - 班级整体数据分析
- **评估管理** - 学生评估任务管理
- **职业指导** - 个性化指导建议

### 管理员端
- **用户管理** - 全校用户权限管理
- **系统设置** - 系统配置和参数
- **数据管理** - 数据导入导出和备份
- **AI配置** - AI服务配置和监控

### 家长端
- **孩子信息** - 查看孩子发展情况
- **学习进展** - 学习状态和成绩跟踪
- **职业规划** - 了解孩子职业规划
- **家校沟通** - 与学校老师沟通

## 数据模型

### 核心实体
- **用户** (users) - 系统用户基础信息
- **学生** (students) - 学生详细信息
- **教师** (teachers) - 教师信息
- **班级** (classes) - 班级信息
- **评估** (assessments) - 评估结果
- **专业** (majors) - 专业信息
- **院校** (universities) - 院校信息
- **职业** (careers) - 职业信息

### 关系图谱
- 学生-专业匹配关系
- 专业-职业对应关系
- 学科-专业关联关系
- 院校-专业开设关系

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

- 项目负责人：AI开发团队
- 邮箱：support@career-planning.com
- 项目地址：[GitHub Repository](https://github.com/your-org/career-planning-system)

## 致谢

感谢大余中学提供的需求支持和反馈，以及所有参与项目开发的贡献者。

---

**版本**: v1.0.0  
**最后更新**: 2024年12月  
**状态**: 开发中