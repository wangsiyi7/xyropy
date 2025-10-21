import neo4j, { Driver, Session } from 'neo4j-driver';
import { config } from '@/lib/config';

class Neo4jService {
  private driver: Driver | null = null;

  constructor() {
    this.connect();
  }

  private connect() {
    try {
      this.driver = neo4j.driver(
        config.neo4j.uri,
        neo4j.auth.basic(config.neo4j.username, config.neo4j.password)
      );
    } catch (error) {
      console.error('Neo4j连接失败:', error);
    }
  }

  async getSession(): Promise<Session | null> {
    if (!this.driver) {
      this.connect();
    }
    return this.driver?.session() || null;
  }

  async close() {
    if (this.driver) {
      await this.driver.close();
    }
  }

  // 创建学生-专业关系
  async createStudentMajorRelation(studentId: string, majorId: string, score: number) {
    const session = await this.getSession();
    if (!session) return;

    try {
      await session.run(
        `MATCH (s:Student {id: $studentId}), (m:Major {id: $majorId})
         MERGE (s)-[r:RECOMMENDED {score: $score}]->(m)
         RETURN r`,
        { studentId, majorId, score }
      );
    } finally {
      await session.close();
    }
  }

  // 创建专业-职业关系
  async createMajorCareerRelation(majorId: string, careerId: string, relevance: number) {
    const session = await this.getSession();
    if (!session) return;

    try {
      await session.run(
        `MATCH (m:Major {id: $majorId}), (c:Career {id: $careerId})
         MERGE (m)-[r:LEADS_TO {relevance: $relevance}]->(c)
         RETURN r`,
        { majorId, careerId, relevance }
      );
    } finally {
      await session.close();
    }
  }

  // 获取学生推荐专业
  async getStudentRecommendations(studentId: string, limit: number = 10) {
    const session = await this.getSession();
    if (!session) return [];

    try {
      const result = await session.run(
        `MATCH (s:Student {id: $studentId})-[r:RECOMMENDED]->(m:Major)
         RETURN m, r.score
         ORDER BY r.score DESC
         LIMIT $limit`,
        { studentId, limit }
      );

      return result.records.map(record => ({
        major: record.get('m').properties,
        score: record.get('r.score')
      }));
    } finally {
      await session.close();
    }
  }

  // 获取专业相关职业
  async getMajorCareers(majorId: string) {
    const session = await this.getSession();
    if (!session) return [];

    try {
      const result = await session.run(
        `MATCH (m:Major {id: $majorId})-[r:LEADS_TO]->(c:Career)
         RETURN c, r.relevance
         ORDER BY r.relevance DESC`,
        { majorId }
      );

      return result.records.map(record => ({
        career: record.get('c').properties,
        relevance: record.get('r.relevance')
      }));
    } finally {
      await session.close();
    }
  }

  // 初始化图数据库结构
  async initializeGraph() {
    const session = await this.getSession();
    if (!session) return;

    try {
      // 创建约束和索引
      await session.run(`
        CREATE CONSTRAINT student_id IF NOT EXISTS FOR (s:Student) REQUIRE s.id IS UNIQUE
      `);
      
      await session.run(`
        CREATE CONSTRAINT major_id IF NOT EXISTS FOR (m:Major) REQUIRE m.id IS UNIQUE
      `);
      
      await session.run(`
        CREATE CONSTRAINT career_id IF NOT EXISTS FOR (c:Career) REQUIRE c.id IS UNIQUE
      `);

      // 创建索引
      await session.run(`
        CREATE INDEX student_grade IF NOT EXISTS FOR (s:Student) ON (s.grade)
      `);
      
      await session.run(`
        CREATE INDEX major_category IF NOT EXISTS FOR (m:Major) ON (m.category)
      `);
    } finally {
      await session.close();
    }
  }
}

export const neo4jService = new Neo4jService();