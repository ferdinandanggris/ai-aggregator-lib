// src/providers/GeminiProvider.ts
import axios from 'axios';
import { BaseProvider } from './BaseProvider';

export class GeminiProvider extends BaseProvider {
  async chat(system: string, user: string, model: string = 'gemini-1.5-flash'): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.apiKey}`;
    
    const res = await axios.post(url, {
      system_instruction: { parts: { text: system } },
      contents: [{ parts: [{ text: user }] }]
    });

    this.usageCount++;
    return res.data.candidates[0].content.parts[0].text.trim();
  }

  // Contoh fitur spesifik Gemini: Vision OCR
  async vision(base64Image: string, prompt: string = "Ekstrak teks"): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;
    const res = await axios.post(url, {
      contents: [{
        parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: base64Image } }]
      }]
    });
    return res.data.candidates[0].content.parts[0].text.trim();
  }
}