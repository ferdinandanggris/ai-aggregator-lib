// src/providers/OpenRouterProvider.ts
import axios from 'axios';
import { BaseProvider } from './BaseProvider';

export class OpenRouterProvider extends BaseProvider {
  async chat(system: string, user: string, model: string = 'meta-llama/llama-3.1-8b-instruct:free'): Promise<string> {
    const res = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ]
    }, {
      headers: { 
        Authorization: `Bearer ${this.apiKey}`,
        'HTTP-Referer': 'https://github.com/aruskas-topup', // Opsional untuk OpenRouter
        'X-Title': 'ArusKas AI Aggregator' 
      }
    });

    this.usageCount++;
    return res.data.choices[0].message.content.trim();
  }
}