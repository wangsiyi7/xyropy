import OpenAI from 'openai'

// AI模型配置接口
export interface AIModelConfig {
  openai: {
    apiKey: string
    model: 'gpt-4' | 'gpt-3.5-turbo'
  }
  domestic: {
    tongyi: { apiKey: string; model: string }
    wenxin: { apiKey: string; model: string }
    zhipu: { apiKey: string; model: string }
  }
}

// 获取AI配置
export const getAIConfig = (): AIModelConfig => ({
  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
    model: 'gpt-4'
  },
  domestic: {
    tongyi: {
      apiKey: process.env.TONGYI_API_KEY || '',
      model: 'qwen-turbo'
    },
    wenxin: {
      apiKey: process.env.WENXIN_API_KEY || '',
      model: 'ernie-bot-turbo'
    },
    zhipu: {
      apiKey: process.env.ZHIPU_API_KEY || '',
      model: 'glm-4'
    }
  }
})

// OpenAI客户端
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

// AI服务类
export class AIService {
  private config: AIModelConfig

  constructor() {
    this.config = getAIConfig()
  }

  // 获取职业规划建议
  async getCareerAdvice(studentProfile: any, assessmentResults: any) {
    try {
      const prompt = `
        基于以下学生信息，提供个性化的职业规划建议：
        
        学生档案：
        - 基本信息：${JSON.stringify(studentProfile.basicInfo)}
        - 兴趣测评：${JSON.stringify(assessmentResults.interests)}
        - 能力评估：${JSON.stringify(assessmentResults.abilities)}
        - 性格测试：${JSON.stringify(assessmentResults.personality)}
        
        请提供：
        1. 推荐的专业方向（3-5个）
        2. 建议的选科组合
        3. 目标大学类型
        4. 学习建议
        5. 职业发展路径
        
        请用中文回答，格式要清晰易读。
      `

      const completion = await openai.chat.completions.create({
        model: this.config.openai.model,
        messages: [
          {
            role: 'system',
            content: '你是一位专业的职业规划师，专门为高中生提供职业规划建议。请基于学生的实际情况，提供专业、实用的建议。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      })

      return completion.choices[0]?.message?.content || '无法生成建议'
    } catch (error) {
      console.error('AI服务错误:', error)
      return 'AI服务暂时不可用，请稍后重试'
    }
  }

  // 专业匹配分析
  async analyzeMajorMatch(studentProfile: any, major: any) {
    try {
      const prompt = `
        分析学生与专业的匹配度：
        
        学生信息：
        - 兴趣：${JSON.stringify(studentProfile.interests)}
        - 能力：${JSON.stringify(studentProfile.abilities)}
        - 成绩：${JSON.stringify(studentProfile.academicRecords)}
        
        专业信息：
        - 专业名称：${major.name}
        - 专业要求：${JSON.stringify(major.requirements)}
        - 就业前景：${JSON.stringify(major.employmentData)}
        
        请提供：
        1. 匹配度评分（0-100）
        2. 匹配优势
        3. 潜在风险
        4. 改进建议
      `

      const completion = await openai.chat.completions.create({
        model: this.config.openai.model,
        messages: [
          {
            role: 'system',
            content: '你是一位专业的教育咨询师，擅长分析学生与专业的匹配度。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.5
      })

      return completion.choices[0]?.message?.content || '无法进行分析'
    } catch (error) {
      console.error('专业匹配分析错误:', error)
      return '分析服务暂时不可用'
    }
  }
}

export const aiService = new AIService()