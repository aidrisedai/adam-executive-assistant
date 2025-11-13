import axios, { AxiosInstance } from 'axios';
import type { Memory } from '@adam/shared';

export interface Mem0Config {
  apiKey: string;
  baseURL?: string;
  userId: string;
}

export interface Mem0Memory {
  id: string;
  memory: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export class Mem0Client {
  private client: AxiosInstance;
  private userId: string;

  constructor(config: Mem0Config) {
    this.userId = config.userId;
    this.client = axios.create({
      baseURL: config.baseURL || 'https://api.mem0.ai/v1',
      headers: {
        'Authorization': `Token ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async addMemory(content: string, metadata?: Record<string, any>): Promise<Memory> {
    try {
      const response = await this.client.post('/memories', {
        user_id: this.userId,
        messages: [{ role: 'user', content }],
        metadata,
      });

      return this.transformMem0Memory(response.data);
    } catch (error) {
      // eslint-disable-next-line no-console
      if (typeof console !== 'undefined') console.error('Failed to add memory:', error);
      throw new Error('Failed to add memory to Mem0');
    }
  }

  async getMemories(query?: string): Promise<Memory[]> {
    try {
      const params: any = { user_id: this.userId };
      if (query) params.query = query;

      const response = await this.client.get('/memories', { params });
      const memories = response.data.memories || response.data.results || [];
      
      return memories.map(this.transformMem0Memory);
    } catch (error) {
      // eslint-disable-next-line no-console
      if (typeof console !== 'undefined') console.error('Failed to get memories:', error);
      return [];
    }
  }

  async searchMemories(query: string, limit: number = 10): Promise<Memory[]> {
    try {
      const response = await this.client.post('/memories/search', {
        user_id: this.userId,
        query,
        limit,
      });

      const memories = response.data.memories || response.data.results || [];
      return memories.map(this.transformMem0Memory);
    } catch (error) {
      // eslint-disable-next-line no-console
      if (typeof console !== 'undefined') console.error('Failed to search memories:', error);
      return [];
    }
  }

  async deleteMemory(memoryId: string): Promise<void> {
    await this.client.delete(`/memories/${memoryId}`, {
      data: { user_id: this.userId },
    });
  }

  async updateMemory(memoryId: string, content: string, metadata?: Record<string, any>): Promise<Memory> {
    const response = await this.client.put(`/memories/${memoryId}`, {
      user_id: this.userId,
      memory: content,
      metadata,
    });

    return this.transformMem0Memory(response.data);
  }

  private transformMem0Memory = (mem0Memory: Mem0Memory): Memory => {
    return {
      id: mem0Memory.id,
      content: mem0Memory.memory,
      type: (mem0Memory.metadata?.type as Memory['type']) || 'context',
      timestamp: new Date(mem0Memory.created_at),
      metadata: mem0Memory.metadata,
    };
  }
}
