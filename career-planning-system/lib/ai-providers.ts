/**
 * AI 模型提供商统一接口
 * 支持 OpenAI 和国内大模型（通义千问、文心一言、智谱AI等）
 */

export type AIProvider = 'openai' | 'tongyi' | 'wenxin' | 'zhipu' | 'hunyuan';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AIProviderConfig {
  apiKey: string;
  baseURL?: string;
  model?: string;
}

/**
 * AI 提供商抽象类
 */
export abstract class AIProviderAdapter {
  protected config: AIProviderConfig;

  constructor(config: AIProviderConfig) {
    this.config = config;
  }

  abstract chat(messages: AIMessage[]): Promise<AIResponse>;
  abstract streamChat(messages: AIMessage[]): AsyncGenerator<string, void, unknown>;
}

/**
 * OpenAI 适配器
 */
export class OpenAIAdapter extends AIProviderAdapter {
  async chat(messages: AIMessage[]): Promise<AIResponse> {
    const response = await fetch(`${this.config.baseURL || 'https://api.openai.com/v1'}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.config.model || 'gpt-4',
        messages,
      }),
    });

    const data = await response.json();
    return {
      content: data.choices[0].message.content,
      usage: {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      },
    };
  }

  async *streamChat(messages: AIMessage[]): AsyncGenerator<string, void, unknown> {
    // 待实现流式响应
    const response = await this.chat(messages);
    yield response.content;
  }
}

/**
 * 通义千问适配器
 */
export class TongyiAdapter extends AIProviderAdapter {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async chat(_messages: AIMessage[]): Promise<AIResponse> {
    // 待实现：调用通义千问 API
    // 使用阿里云 DashScope API
    throw new Error('通义千问适配器待实现');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async *streamChat(_messages: AIMessage[]): AsyncGenerator<string, void, unknown> {
    throw new Error('通义千问流式响应待实现');
  }
}

/**
 * 文心一言适配器
 */
export class WenxinAdapter extends AIProviderAdapter {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async chat(_messages: AIMessage[]): Promise<AIResponse> {
    // 待实现：调用文心一言 API
    throw new Error('文心一言适配器待实现');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async *streamChat(_messages: AIMessage[]): AsyncGenerator<string, void, unknown> {
    throw new Error('文心一言流式响应待实现');
  }
}

/**
 * 智谱AI适配器
 */
export class ZhipuAdapter extends AIProviderAdapter {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async chat(_messages: AIMessage[]): Promise<AIResponse> {
    // 待实现：调用智谱AI API (ChatGLM)
    throw new Error('智谱AI适配器待实现');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async *streamChat(_messages: AIMessage[]): AsyncGenerator<string, void, unknown> {
    throw new Error('智谱AI流式响应待实现');
  }
}

/**
 * AI 提供商工厂
 */
export function createAIProvider(provider: AIProvider, config: AIProviderConfig): AIProviderAdapter {
  switch (provider) {
    case 'openai':
      return new OpenAIAdapter(config);
    case 'tongyi':
      return new TongyiAdapter(config);
    case 'wenxin':
      return new WenxinAdapter(config);
    case 'zhipu':
      return new ZhipuAdapter(config);
    case 'hunyuan':
      throw new Error('腾讯混元适配器待实现');
    default:
      throw new Error(`未知的AI提供商: ${provider}`);
  }
}

/**
 * 获取默认 AI 客户端
 */
export function getDefaultAIClient(): AIProviderAdapter {
  const provider = (process.env.NEXT_PUBLIC_AI_PROVIDER || 'openai') as AIProvider;
  const apiKey = process.env.NEXT_PUBLIC_AI_API_KEY || '';
  
  return createAIProvider(provider, { apiKey });
}
