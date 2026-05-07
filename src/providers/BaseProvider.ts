// src/providers/BaseProvider.ts
export abstract class BaseProvider {
  protected apiKey: string;
  public usageCount: number = 0; // Contoh fitur tambahan: hitung jumlah pemakaian

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  abstract chat(system: string, user: string, model?: string): Promise<string>;
  
  // Nanti kamu bisa tambahkan fungsi umum di sini
  getUsage() {
    return this.usageCount;
  }
}