export type AIProvider = 'groq' | 'openrouter' | 'gemini' | 'deepseek';

export interface AIConfig {
  keys: {
    groq?: string;
    openRouter?: string;
    gemini?: string;
    deepSeek?: string;
  };
}

export interface ChatResponse {
  provider: AIProvider;
  content: string;
}