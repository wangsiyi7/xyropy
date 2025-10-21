import OpenAI from 'openai';
import { config } from '@/lib/config';

// OpenAI客户端
export const openai = new OpenAI({
  apiKey: config.ai.openai.apiKey,
});

// AI服务类型
export enum AIService {
  OPENAI = 'openai',
  TONGYI = 'tongyi',
  WENXIN = 'wenxin',
  ZHIPU = 'zhipu',
}

// AI服务配置
export const aiServices = {
  [AIService.OPENAI]: {
    name: 'OpenAI GPT-4',
    apiKey: config.ai.openai.apiKey,
    baseUrl: 'https://api.openai.com/v1',
  },
  [AIService.TONGYI]: {
    name: '通义千问',
    apiKey: config.ai.tongyi.apiKey,
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1',
  },
  [AIService.WENXIN]: {
    name: '文心一言',
    apiKey: config.ai.wenxin.apiKey,
    baseUrl: 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1',
  },
  [AIService.ZHIPU]: {
    name: '智谱AI',
    apiKey: config.ai.zhipu.apiKey,
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
  },
} as const;

// AI服务接口
export interface AIServiceInterface {
  generateText(prompt: string, options?: Record<string, unknown>): Promise<string>;
  generateRecommendations(data: Record<string, unknown>): Promise<unknown[]>;
  analyzeProfile(profile: Record<string, unknown>): Promise<Record<string, unknown>>;
}

// OpenAI实现
export class OpenAIService implements AIServiceInterface {
  async generateText(prompt: string, options: Record<string, unknown> = {}): Promise<string> {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      ...options,
    });
    return response.choices[0]?.message?.content || '';
  }

  async generateRecommendations(data: Record<string, unknown>): Promise<unknown[]> {
    const prompt = `基于以下学生数据，生成职业规划建议：${JSON.stringify(data)}`;
    const response = await this.generateText(prompt);
    return JSON.parse(response);
  }

  async analyzeProfile(profile: Record<string, unknown>): Promise<Record<string, unknown>> {
    const prompt = `分析以下学生画像，提供专业建议：${JSON.stringify(profile)}`;
    const response = await this.generateText(prompt);
    return { analysis: response };
  }
}

// 国内大模型服务（占位实现）
export class TongyiService implements AIServiceInterface {
  async generateText(prompt: string, options: Record<string, unknown> = {}): Promise<string> {
    // TODO: 实现通义千问API调用
    console.log('通义千问服务调用:', { prompt, options });
    return '通义千问服务暂未实现';
  }

  async generateRecommendations(data: Record<string, unknown>): Promise<unknown[]> {
    // TODO: 实现推荐生成
    console.log('通义千问推荐生成:', data);
    return [];
  }

  async analyzeProfile(profile: Record<string, unknown>): Promise<Record<string, unknown>> {
    // TODO: 实现画像分析
    console.log('通义千问画像分析:', profile);
    return {};
  }
}

// AI服务工厂
export class AIServiceFactory {
  static createService(service: AIService): AIServiceInterface {
    switch (service) {
      case AIService.OPENAI:
        return new OpenAIService();
      case AIService.TONGYI:
        return new TongyiService();
      default:
        return new OpenAIService();
    }
  }
}