import neo4j, { Driver, Session } from 'neo4j-driver'

class Neo4jService {
  private driver: Driver | null = null

  constructor() {
    this.connect()
  }

  private connect() {
    try {
      this.driver = neo4j.driver(
        process.env.NEO4J_URI || 'bolt://localhost:7687',
        neo4j.auth.basic(
          process.env.NEO4J_USERNAME || 'neo4j',
          process.env.NEO4J_PASSWORD || 'password'
        )
      )
      console.log('Neo4j连接成功')
    } catch (error) {
      console.error('Neo4j连接失败:', error)
    }
  }

  async getSession(): Promise<Session | null> {
    if (!this.driver) {
      console.error('Neo4j驱动未初始化')
      return null
    }
    return this.driver.session()
  }

  // 创建学生节点
  async createStudent(studentData: any) {
    const session = await this.getSession()
    if (!session) return null

    try {
      const result = await session.run(
        `CREATE (s:Student {
          id: $id,
          name: $name,
          grade: $grade,
          class: $class,
          interests: $interests,
          abilities: $abilities,
          personality: $personality,
          createdAt: datetime()
        }) RETURN s`,
        studentData
      )
      return result.records[0]?.get('s')
    } catch (error) {
      console.error('创建学生节点失败:', error)
      return null
    } finally {
      await session.close()
    }
  }

  // 创建专业节点
  async createMajor(majorData: any) {
    const session = await this.getSession()
    if (!session) return null

    try {
      const result = await session.run(
        `CREATE (m:Major {
          id: $id,
          name: $name,
          university: $university,
          requirements: $requirements,
          employmentRate: $employmentRate,
          avgSalary: $avgSalary,
          createdAt: datetime()
        }) RETURN m`,
        majorData
      )
      return result.records[0]?.get('m')
    } catch (error) {
      console.error('创建专业节点失败:', error)
      return null
    } finally {
      await session.close()
    }
  }

  // 创建学生-专业匹配关系
  async createMatchRelationship(studentId: string, majorId: string, matchScore: number) {
    const session = await this.getSession()
    if (!session) return null

    try {
      const result = await session.run(
        `MATCH (s:Student {id: $studentId})
         MATCH (m:Major {id: $majorId})
         CREATE (s)-[r:MATCHES {
           score: $matchScore,
           createdAt: datetime()
         }]->(m)
         RETURN r`,
        { studentId, majorId, matchScore }
      )
      return result.records[0]?.get('r')
    } catch (error) {
      console.error('创建匹配关系失败:', error)
      return null
    } finally {
      await session.close()
    }
  }

  // 获取学生推荐专业
  async getRecommendedMajors(studentId: string, limit: number = 10) {
    const session = await this.getSession()
    if (!session) return []

    try {
      const result = await session.run(
        `MATCH (s:Student {id: $studentId})-[r:MATCHES]->(m:Major)
         RETURN m, r.score as matchScore
         ORDER BY matchScore DESC
         LIMIT $limit`,
        { studentId, limit }
      )
      return result.records.map(record => ({
        major: record.get('m'),
        matchScore: record.get('matchScore')
      }))
    } catch (error) {
      console.error('获取推荐专业失败:', error)
      return []
    } finally {
      await session.close()
    }
  }

  // 获取专业相关职业
  async getRelatedCareers(majorId: string) {
    const session = await this.getSession()
    if (!session) return []

    try {
      const result = await session.run(
        `MATCH (m:Major {id: $majorId})-[r:LEADS_TO]->(c:Career)
         RETURN c, r.probability as probability
         ORDER BY probability DESC`,
        { majorId }
      )
      return result.records.map(record => ({
        career: record.get('c'),
        probability: record.get('probability')
      }))
    } catch (error) {
      console.error('获取相关职业失败:', error)
      return []
    } finally {
      await session.close()
    }
  }

  // 关闭连接
  async close() {
    if (this.driver) {
      await this.driver.close()
    }
  }
}

export const neo4jService = new Neo4jService()