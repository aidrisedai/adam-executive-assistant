import OpenAI from 'openai';
import { Mem0Client } from '@adam/memory-mem0';
import type { DayPlan, Task, CalendarEvent, Memory } from '@adam/shared';
import { ADAM_PERSONA, DEFAULT_INSTRUCTIONS } from './persona';

export interface AdamConfig {
  openaiApiKey: string;
  mem0ApiKey: string;
  userId: string;
}

export class AdamAssistant {
  private openai: OpenAI;
  private memory: Mem0Client;

  constructor(config: AdamConfig) {
    this.openai = new OpenAI({ apiKey: config.openaiApiKey });
    this.memory = new Mem0Client({
      apiKey: config.mem0ApiKey,
      userId: config.userId,
    });
  }

  async chat(message: string, includeMemory: boolean = true): Promise<string> {
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: ADAM_PERSONA.systemPrompt },
    ];

    // Include relevant memories for context
    if (includeMemory) {
      const memories = await this.memory.searchMemories(message, 5);
      if (memories.length > 0) {
        const memoryContext = memories.map((m) => m.content).join('\n');
        messages.push({
          role: 'system',
          content: `Relevant context from memory:\n${memoryContext}`,
        });
      }
    }

    messages.push({ role: 'user', content: message });

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages,
      temperature: 0.7,
    });

    const reply = response.choices[0].message.content || '';

    // Store this interaction in memory
    await this.memory.addMemory(
      `User said: "${message}". Adam responded: "${reply}"`,
      { type: 'conversation', timestamp: new Date().toISOString() }
    );

    return reply;
  }

  async generateDayPlan(
    events: CalendarEvent[],
    tasks: Task[]
  ): Promise<DayPlan> {
    const date = new Date();
    
    const prompt = `Generate a concise daily briefing for ${date.toLocaleDateString()}.

Calendar Events:
${events.map((e) => `- ${e.title} at ${e.startTime.toLocaleTimeString()}`).join('\n')}

Tasks:
${tasks.map((t) => `- [${t.priority}] ${t.title}`).join('\n')}

${DEFAULT_INSTRUCTIONS}

Provide:
1. A brief summary of the day (2-3 sentences)
2. Top 3 priorities
3. Any scheduling suggestions or warnings`;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: ADAM_PERSONA.systemPrompt },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    });

    const summary = response.choices[0].message.content || 'Your day awaits!';
    
    // Extract suggestions (simplified - in production you'd use structured output)
    const suggestions = [
      'Review your calendar before the first meeting',
      'Block focus time for high-priority tasks',
      'Take breaks between back-to-back meetings',
    ];

    return {
      date,
      summary,
      events,
      tasks,
      suggestions,
    };
  }

  async rememberFact(fact: string, type: Memory['type'] = 'fact'): Promise<void> {
    await this.memory.addMemory(fact, { type });
  }

  async recallMemories(query: string): Promise<Memory[]> {
    return this.memory.searchMemories(query);
  }

  async getGreeting(): Promise<string> {
    const hour = new Date().getHours();
    let timeOfDay = 'morning';
    if (hour >= 12 && hour < 17) timeOfDay = 'afternoon';
    else if (hour >= 17) timeOfDay = 'evening';

    const memories = await this.memory.getMemories();
    const hasContext = memories.length > 0;

    if (hasContext) {
      return this.chat(`Give a brief ${timeOfDay} greeting that references something relevant from our recent interactions.`, true);
    }

    return `Good ${timeOfDay}! I'm Adam, your executive assistant. Let's make today productive.`;
  }
}
