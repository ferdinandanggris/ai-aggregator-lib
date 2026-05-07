// src/AIAggregator.ts
import { AIConfig, AIProvider } from './types';
import { GroqProvider } from './providers/GroqProvider';
import { GeminiProvider } from './providers/GeminiProvider';
import { DeepSeekProvider } from './providers/DeepSeekProvider';
import { OpenRouterProvider } from './providers/OpenRouterProvider';

export class AIAggregator {
  public groq?: GroqProvider;
  public gemini?: GeminiProvider;
  public deepseek?: DeepSeekProvider;
  public openrouter?: OpenRouterProvider;

  constructor(config: AIConfig) {
    if (config.keys.groq) this.groq = new GroqProvider(config.keys.groq);
    if (config.keys.gemini) this.gemini = new GeminiProvider(config.keys.gemini);
    if (config.keys.deepSeek) this.deepseek = new DeepSeekProvider(config.keys.deepSeek);
    if (config.keys.openRouter) this.openrouter = new OpenRouterProvider(config.keys.openRouter);
  }

  /**
   * Fungsi untuk memanggil AI secara dinamis berdasarkan nama provider.
   * Sangat berguna jika kamu ingin membuat loop fallback sendiri.
   */
  async chat(providerName: AIProvider, system: string, user: string, model?: string): Promise<string> {
    // Memetakan string provider ke instance yang ada
    const providerMap: Record<AIProvider, any> = {
      groq: this.groq,
      gemini: this.gemini,
      deepseek: this.deepseek,
      openrouter: this.openrouter
    };

    const instance = providerMap[providerName];
    if (!instance) {
      throw new Error(`Provider ${providerName} is not initialized. Please check your API Keys.`);
    }

    return await instance.chat(system, user, model);
  }
}