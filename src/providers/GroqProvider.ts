// src/providers/GroqProvider.ts
import Groq from 'groq-sdk';
import { BaseProvider } from './BaseProvider';

export class GroqProvider extends BaseProvider {
  private client: Groq;

  constructor(apiKey: string) {
    super(apiKey);
    this.client = new Groq({ apiKey });
  }

  async chat(system: string, user: string, model: string = 'llama-3.1-8b-instant'): Promise<string> {
    const res = await this.client.chat.completions.create({
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      model: model,
    });
    this.usageCount++;
    try {
         if(res.choices && res.choices.length > 0) {
            const result = res.choices[0] as any;
            return result.message.content.trim();
        }
    throw new Error('No response from Groq API');
    }catch(e) {
        console.log(e);
        throw new Error('No response from Groq API');
    }
  }

  // Contoh fungsi spesifik: Get token rate limit (info dari header jika tersedia)
  async getLimitInfo() {
    // Logika spesifik Groq di sini
  }
}