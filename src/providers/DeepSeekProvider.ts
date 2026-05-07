// src/providers/DeepSeekProvider.ts
import axios from 'axios';
import { BaseProvider } from './BaseProvider';

export class DeepSeekProvider extends BaseProvider {
  async chat(system: string, user: string, model: string = 'deepseek-chat'): Promise<string> {
    const res = await axios.post('https://api.deepseek.com/chat/completions', {
      model,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
    }, { headers: { Authorization: `Bearer ${this.apiKey}` } });
    
    this.usageCount++;
    return res.data.choices[0].message.content.trim();
  }
}