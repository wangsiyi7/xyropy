# 部署指南

## 环境准备

### 1. Supabase设置

#### 创建项目
1. 访问 [supabase.com](https://supabase.com)
2. 创建新项目
3. 记录项目URL和anon key

#### 数据库迁移
```sql
-- 执行 schema 创建脚本
-- 参考 docs/TECH_STACK.md 中的数据库设计
```

#### 启用RLS
```sql
-- 为每个表启用Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
-- ... 其他表
```

### 2. Neo4j设置

#### 使用Neo4j Aura（云服务）
1. 访问 [neo4j.com/cloud/aura](https://neo4j.com/cloud/aura/)
2. 创建免费实例
3. 记录连接URI和密码

#### 本地部署
```bash
# 使用Docker
docker run \
  --name neo4j \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password \
  neo4j:5

# 访问浏览器界面
open http://localhost:7474
```

### 3. AI模型配置

#### OpenAI
```bash
# 获取API Key
# https://platform.openai.com/api-keys

export OPENAI_API_KEY="sk-..."
```

#### 通义千问
```bash
# 阿里云DashScope
# https://dashscope.console.aliyun.com/

export TONGYI_API_KEY="sk-..."
```

#### 文心一言
```bash
# 百度智能云
# https://cloud.baidu.com/product/wenxinworkshop

export WENXIN_API_KEY="..."
export WENXIN_SECRET_KEY="..."
```

#### 智谱AI
```bash
# https://open.bigmodel.cn/

export ZHIPU_API_KEY="..."
```

## Vercel部署（推荐）

### 步骤1: 推送代码到GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/career-planning.git
git push -u origin main
```

### 步骤2: 在Vercel导入项目

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Import Project"
3. 选择GitHub仓库
4. 选择 `career-planning-system` 目录

### 步骤3: 配置环境变量

在Vercel项目设置中添加：

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhb...
NEXT_PUBLIC_AI_PROVIDER=openai
NEXT_PUBLIC_AI_API_KEY=sk-...
NEO4J_URI=bolt://...
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=...
```

### 步骤4: 部署

点击 "Deploy"，等待构建完成。

## 自托管部署

### 使用Docker Compose

#### 1. 创建配置文件

```bash
# .env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhb...
NEXT_PUBLIC_AI_PROVIDER=openai
NEXT_PUBLIC_AI_API_KEY=sk-...
NEO4J_URI=bolt://neo4j:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_password
```

#### 2. 启动服务

```bash
docker-compose up -d
```

#### 3. 访问应用

```
应用: http://localhost:3000
Neo4j: http://localhost:7474
```

### 使用PM2（Node.js进程管理）

#### 1. 安装PM2

```bash
npm install -g pm2
```

#### 2. 构建项目

```bash
npm run build
```

#### 3. 启动应用

```bash
pm2 start npm --name "career-planning" -- start
```

#### 4. 设置开机自启

```bash
pm2 startup
pm2 save
```

#### 5. 监控

```bash
pm2 monit
```

## Nginx反向代理

### 配置示例

```nginx
server {
    listen 80;
    server_name career.dayuschool.com;

    # HTTPS重定向
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name career.dayuschool.com;

    ssl_certificate /etc/ssl/certs/career.crt;
    ssl_certificate_key /etc/ssl/private/career.key;

    # 安全头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # 反向代理
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # 静态资源缓存
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, immutable";
    }
}
```

## 数据库迁移

### Supabase迁移

```bash
# 安装Supabase CLI
npm install -g supabase

# 登录
supabase login

# 链接项目
supabase link --project-ref YOUR_PROJECT_REF

# 创建迁移
supabase migration new initial_schema

# 执行迁移
supabase db push
```

### Neo4j数据导入

```cypher
// 导入江西省高校数据
LOAD CSV WITH HEADERS FROM 'file:///universities.csv' AS row
CREATE (:University {
  id: row.id,
  name: row.name,
  province: row.province,
  city: row.city,
  level: row.level
});

// 导入专业数据
LOAD CSV WITH HEADERS FROM 'file:///majors.csv' AS row
CREATE (:Major {
  id: row.id,
  code: row.code,
  name: row.name,
  category: row.category
});

// 创建关系
MATCH (u:University {id: row.university_id})
MATCH (m:Major {id: row.major_id})
CREATE (u)-[:OFFERS]->(m);
```

## 性能优化

### 1. 启用CDN

在Vercel中自动启用CDN，无需额外配置。

### 2. 数据库连接池

```typescript
// lib/supabase-server.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    db: {
      schema: 'public',
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: {
        'x-application-name': 'career-planning',
      },
    },
  }
);
```

### 3. Redis缓存（可选）

```typescript
// lib/redis.ts
import { Redis } from '@upstash/redis';

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

// 缓存专业数据
await redis.setex('majors:all', 3600, JSON.stringify(majors));
```

## 监控与告警

### 1. Sentry错误追踪

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### 2. 日志管理

```typescript
// lib/logger.ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
    },
  },
});
```

### 3. Uptime监控

使用 [UptimeRobot](https://uptimerobot.com/) 或 [Pingdom](https://www.pingdom.com/) 监控服务可用性。

## 备份策略

### 1. Supabase自动备份

Supabase Pro计划包含每日自动备份。

### 2. Neo4j备份

```bash
# 使用neo4j-admin dump
neo4j-admin database dump neo4j --to=/backups/neo4j-$(date +%Y%m%d).dump

# 定时任务
0 2 * * * /usr/bin/neo4j-admin database dump neo4j --to=/backups/neo4j-$(date +\%Y\%m\%d).dump
```

### 3. 代码备份

```bash
# 定期推送到远程仓库
git push origin main

# 使用GitHub Actions自动备份
```

## 故障恢复

### 1. Supabase恢复

```bash
# 从备份恢复
supabase db restore --project-ref YOUR_PROJECT_REF
```

### 2. Neo4j恢复

```bash
# 停止Neo4j
neo4j stop

# 恢复数据
neo4j-admin database load neo4j --from=/backups/neo4j-20241021.dump

# 启动Neo4j
neo4j start
```

### 3. 应用回滚

```bash
# Vercel回滚到上一个版本
vercel rollback
```

## 扩容方案

### 水平扩容

1. **Vercel**: 自动扩容，无需配置
2. **Supabase**: 升级到Pro/Enterprise计划
3. **Neo4j**: 使用Neo4j Cluster

### 垂直扩容

1. 升级服务器配置
2. 增加数据库连接数
3. 优化查询性能

## 安全检查清单

- [ ] HTTPS启用
- [ ] 环境变量加密
- [ ] 数据库RLS启用
- [ ] API速率限制
- [ ] CORS配置正确
- [ ] 密钥定期轮换
- [ ] 日志审计启用
- [ ] 备份测试完成
- [ ] 监控告警配置
- [ ] 安全扫描通过

## 上线检查清单

- [ ] 所有环境变量已配置
- [ ] 数据库迁移已完成
- [ ] 测试数据已清理
- [ ] 性能测试通过
- [ ] 安全扫描无问题
- [ ] 监控系统已部署
- [ ] 备份策略已实施
- [ ] 文档已更新
- [ ] 团队培训已完成
- [ ] 应急方案已准备
