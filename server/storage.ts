import { randomUUID } from "crypto";

export interface UserCredits {
  id: string;
  visitorId: string;
  credits: number;
}

export interface IStorage {
  getCredits(visitorId: string): Promise<number>;
  setCredits(visitorId: string, credits: number): Promise<void>;
  useCredit(visitorId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private credits: Map<string, number>;

  constructor() {
    this.credits = new Map();
  }

  async getCredits(visitorId: string): Promise<number> {
    return this.credits.get(visitorId) ?? 0;
  }

  async setCredits(visitorId: string, credits: number): Promise<void> {
    this.credits.set(visitorId, credits);
  }

  async useCredit(visitorId: string): Promise<boolean> {
    const current = await this.getCredits(visitorId);
    if (current <= 0) return false;
    await this.setCredits(visitorId, current - 1);
    return true;
  }
}

export const storage = new MemStorage();
