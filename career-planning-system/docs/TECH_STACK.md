# 技术栈详细说明

## 前端技术

### 核心框架
- **Next.js 14+**: React元框架，提供SSR/SSG支持
- **React 18+**: UI库
- **TypeScript**: 类型安全的JavaScript超集

### 样式方案
- **Tailwind CSS**: 实用优先的CSS框架
- **class-variance-authority**: 组件变体管理
- **tailwind-merge**: Tailwind类名合并工具

### 数据可视化
- **Recharts**: 基于React的图表库
  - 雷达图（RadarChart）：学科能力分析
  - 柱状图（BarChart）：成绩对比
  - 折线图（LineChart）：趋势分析

### 表单处理
- **React Hook Form**: 高性能表单库
- **Zod**: TypeScript优先的模式验证

### UI组件
- **Lucide React**: 现代图标库
- **Framer Motion**: 动画库（预留）

## 后端技术

### Supabase（BaaS平台）

#### 核心功能
1. **PostgreSQL数据库**
   - 强类型数据存储
   - 关系型数据管理
   - 全文搜索支持

2. **Row Level Security (RLS)**
   - 基于角色的访问控制
   - 数据隔离保护
   - 细粒度权限管理

3. **实时订阅**
   - WebSocket连接
   - 实时数据更新
   - 协作功能支持

4. **Edge Functions**
   - Serverless函数
   - 业务逻辑处理
   - 第三方API集成

#### 数据库Schema设计

```sql
-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL CHECK (role IN ('student', 'teacher', 'admin', 'parent')),
  sub_role TEXT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 学生表
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  student_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  gender TEXT CHECK (gender IN ('male', 'female')),
  grade INTEGER CHECK (grade IN (1, 2, 3)),
  class_id UUID REFERENCES classes(id),
  enrollment_year INTEGER,
  birth_date DATE,
  avatar_url TEXT
);

-- 班级表
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  grade INTEGER NOT NULL,
  teacher_id UUID REFERENCES users(id),
  academic_year INTEGER,
  student_count INTEGER DEFAULT 0
);

-- 测评表
CREATE TABLE assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  type TEXT NOT NULL,
  result_data JSONB NOT NULL,
  score NUMERIC,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  interpretation TEXT
);

-- 专业表
CREATE TABLE majors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  university_id UUID REFERENCES universities(id),
  required_subjects JSONB,
  description TEXT,
  employment_rate NUMERIC,
  average_salary INTEGER
);

-- 高校表
CREATE TABLE universities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  province TEXT,
  city TEXT,
  level TEXT,
  type TEXT
);

-- 学科成绩表
CREATE TABLE subject_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  subject TEXT NOT NULL,
  score NUMERIC NOT NULL,
  max_score NUMERIC NOT NULL,
  exam_type TEXT,
  exam_date DATE,
  grade INTEGER,
  semester INTEGER
);
```

#### RLS策略示例

```sql
-- 学生只能查看自己的数据
CREATE POLICY "Students can view own data" ON students
  FOR SELECT USING (auth.uid() = user_id);

-- 教师可以查看所属班级学生数据
CREATE POLICY "Teachers can view class students" ON students
  FOR SELECT USING (
    class_id IN (
      SELECT id FROM classes WHERE teacher_id = auth.uid()
    )
  );

-- 管理员可以查看所有数据
CREATE POLICY "Admins can view all" ON students
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### Neo4j图数据库

#### 节点设计

```cypher
// 学生节点
(:Student {
  id: UUID,
  name: String,
  grade: Integer,
  class: String
})

// 专业节点
(:Major {
  id: UUID,
  name: String,
  category: String,
  university: String
})

// 学科节点
(:Subject {
  name: String,
  category: String
})

// 职业节点
(:Career {
  id: UUID,
  name: String,
  industry: String,
  averageSalary: Integer
})

// 高校节点
(:University {
  id: UUID,
  name: String,
  level: String
})

// 技能节点
(:Skill {
  name: String,
  category: String
})
```

#### 关系设计

```cypher
// 学生兴趣
(:Student)-[:INTERESTED_IN {score: Float, timestamp: DateTime}]->(:Major)

// 专业-学科要求
(:Major)-[:REQUIRES {importance: String}]->(:Subject)

// 专业-职业路径
(:Major)-[:LEADS_TO {probability: Float}]->(:Career)

// 职业-技能要求
(:Career)-[:NEEDS_SKILL {proficiency: String}]->(:Skill)

// 高校-专业
(:University)-[:OFFERS {enrollment: Integer}]->(:Major)

// 学生-学科优势
(:Student)-[:GOOD_AT {score: Float}]->(:Subject)
```

#### 查询示例

```cypher
// 为学生推荐专业（基于兴趣和能力）
MATCH (s:Student {id: $studentId})
MATCH (s)-[:GOOD_AT]->(sub:Subject)<-[:REQUIRES]-(m:Major)
MATCH (m)-[:LEADS_TO]->(c:Career)
WITH m, COUNT(DISTINCT sub) as matchCount, AVG(c.averageSalary) as avgSalary
RETURN m, matchCount, avgSalary
ORDER BY matchCount DESC, avgSalary DESC
LIMIT 20

// 查找职业路径
MATCH path = (m:Major)-[:LEADS_TO*1..3]->(c:Career)
WHERE m.id = $majorId
RETURN path
```

## AI集成

### 多模型适配架构

```typescript
// 统一接口
interface AIProviderAdapter {
  chat(messages: AIMessage[]): Promise<AIResponse>;
  streamChat(messages: AIMessage[]): AsyncGenerator<string>;
}

// 支持的提供商
type AIProvider = 'openai' | 'tongyi' | 'wenxin' | 'zhipu' | 'hunyuan';
```

### OpenAI集成

```typescript
const client = new OpenAIAdapter({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4-turbo'
});

const response = await client.chat([
  { role: 'system', content: '你是一名职业规划专家' },
  { role: 'user', content: '我应该选择什么专业？' }
]);
```

### 国内大模型集成

#### 通义千问（阿里云）
- API: DashScope
- 模型: qwen-turbo, qwen-plus, qwen-max

#### 文心一言（百度）
- API: Wenxin Workshop
- 模型: ERNIE-Bot-4, ERNIE-Bot-turbo

#### 智谱AI
- API: ChatGLM API
- 模型: GLM-4, GLM-3-Turbo

#### 腾讯混元
- API: Hunyuan API
- 模型: hunyuan-lite, hunyuan-standard

## 部署方案

### Vercel部署（推荐）

**优势**：
- 零配置部署
- 自动CI/CD
- 全球CDN加速
- Serverless自动扩容

**步骤**：
1. 推送代码到GitHub
2. 在Vercel导入项目
3. 配置环境变量
4. 自动构建和部署

### 自托管部署

#### Docker部署

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
    depends_on:
      - neo4j
  
  neo4j:
    image: neo4j:5
    ports:
      - "7474:7474"
      - "7687:7687"
    environment:
      - NEO4J_AUTH=neo4j/password
    volumes:
      - neo4j_data:/data

volumes:
  neo4j_data:
```

## 性能优化

### 前端优化

1. **代码分割**
   - 动态import
   - 路由级别分割
   - 组件懒加载

2. **图片优化**
   - Next.js Image组件
   - WebP格式
   - 响应式图片

3. **缓存策略**
   - ISR（增量静态再生成）
   - SWR（Stale-While-Revalidate）
   - Service Worker

### 后端优化

1. **数据库索引**
```sql
CREATE INDEX idx_students_grade ON students(grade);
CREATE INDEX idx_assessments_student ON assessments(student_id);
CREATE INDEX idx_scores_student_subject ON subject_scores(student_id, subject);
```

2. **查询优化**
   - 使用prepared statements
   - 批量查询
   - 分页加载

3. **缓存层**
   - Redis缓存热点数据
   - CDN缓存静态资源
   - 浏览器缓存策略

## 安全措施

1. **认证授权**
   - Supabase JWT认证
   - Row Level Security
   - 角色权限控制

2. **数据加密**
   - HTTPS传输
   - 数据库加密
   - 敏感信息脱敏

3. **输入验证**
   - Zod schema验证
   - XSS防护
   - SQL注入防护

4. **API安全**
   - Rate limiting
   - CORS配置
   - API密钥管理

## 监控与日志

1. **错误追踪**
   - Sentry集成
   - 错误边界
   - 日志聚合

2. **性能监控**
   - Vercel Analytics
   - Web Vitals
   - 自定义指标

3. **日志系统**
   - 结构化日志
   - 日志级别
   - 日志归档

## 测试策略

1. **单元测试**
   - Jest + React Testing Library
   - 组件测试
   - 工具函数测试

2. **集成测试**
   - API测试
   - 数据库测试
   - 端到端流程

3. **E2E测试**
   - Playwright
   - 关键用户流程
   - 回归测试

## 开发工具

1. **代码质量**
   - ESLint
   - Prettier
   - TypeScript strict mode

2. **版本控制**
   - Git
   - Conventional Commits
   - Semantic Versioning

3. **CI/CD**
   - GitHub Actions
   - 自动化测试
   - 自动化部署
