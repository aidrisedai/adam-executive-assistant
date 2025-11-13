import { Router } from 'express';
import { AdamAssistant } from '@adam/core';

export const adamRouter = Router();

// This would be better with proper auth and per-user instances
// For now, we'll create a singleton (NOT production-ready)
let adamInstance: AdamAssistant | null = null;

function getAdam(): AdamAssistant {
  if (!adamInstance) {
    adamInstance = new AdamAssistant({
      openaiApiKey: process.env.OPENAI_API_KEY!,
      mem0ApiKey: process.env.MEM0_API_KEY!,
      userId: process.env.USER_ID!,
    });
  }
  return adamInstance;
}

// Chat endpoint
adamRouter.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const adam = getAdam();
    const response = await adam.chat(message);
    
    return res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    return res.status(500).json({ error: 'Failed to process chat message' });
  }
});

// Get greeting
adamRouter.get('/greeting', async (_req, res) => {
  try {
    const adam = getAdam();
    const greeting = await adam.getGreeting();
    
    return res.json({ greeting });
  } catch (error) {
    console.error('Greeting error:', error);
    return res.status(500).json({ error: 'Failed to generate greeting' });
  }
});

// Generate day plan
adamRouter.post('/plan', async (req, res) => {
  try {
    const { events = [], tasks = [] } = req.body;
    
    const adam = getAdam();
    const plan = await adam.generateDayPlan(events, tasks);
    
    res.json({ plan });
  } catch (error) {
    console.error('Plan generation error:', error);
    res.status(500).json({ error: 'Failed to generate day plan' });
  }
});

// Remember fact
adamRouter.post('/memory', async (req, res) => {
  try {
    const { fact, type = 'fact' } = req.body;
    
    if (!fact) {
      return res.status(400).json({ error: 'Fact is required' });
    }

    const adam = getAdam();
    await adam.rememberFact(fact, type);
    
    return res.json({ success: true });
  } catch (error) {
    console.error('Memory error:', error);
    return res.status(500).json({ error: 'Failed to store memory' });
  }
});

// Recall memories
adamRouter.get('/memory', async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Query is required' });
    }

    const adam = getAdam();
    const memories = await adam.recallMemories(query);
    
    return res.json({ memories });
  } catch (error) {
    console.error('Recall error:', error);
    return res.status(500).json({ error: 'Failed to recall memories' });
  }
});
