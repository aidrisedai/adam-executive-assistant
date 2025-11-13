# Quick Start Guide

Get Adam up and running in 5 minutes!

## Step 1: Get API Keys (2 minutes)

### OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

### Mem0 API Key
1. Go to https://app.mem0.ai/
2. Sign up or log in  
3. Navigate to API Keys section
4. Copy your API key

## Step 2: Configure Environment (1 minute)

Edit the `.env` file in the project root:

```bash
OPENAI_API_KEY=sk-your-actual-key-here
MEM0_API_KEY=your-mem0-key-here
USER_ID=test-user-001
PORT=3000
NODE_ENV=development
```

## Step 3: Start Adam (2 minutes)

```bash
# Make sure you're in the project directory
cd adam-executive-assistant

# Start both desktop app and backend server
npm run dev
```

This command will:
1. Start the backend API server on http://localhost:3000
2. Open the Adam desktop app in an Electron window

## Step 4: Chat with Adam!

Once the app opens, try these:

1. **Basic conversation:**
   - "Hello Adam!"
   - "What can you help me with?"

2. **Remember something:**
   - "Remember that I prefer morning meetings"
   - "I work best between 9am and 2pm"

3. **Recall information:**
   - "What have I told you about my preferences?"
   - "What do you know about me?"

4. **Get help:**
   - "Help me plan my day"
   - "What should I focus on?"

## Troubleshooting

### "Failed to connect to server"
- Make sure the server is running: `npm run dev:server`
- Check that port 3000 is available
- Verify your `.env` file has the correct API keys

### "Failed to fetch greeting"
- Check your OpenAI API key is correct
- Ensure you have credits in your OpenAI account
- Check the server logs for error messages

### Build errors
- Run `npm install` again to ensure all dependencies are installed
- Try `npm run build` to rebuild the packages
- Check that you're using Node.js 18 or higher: `node --version`

## What's Next?

- Check out the full README.md for more details
- Explore the WARP.md for development guidelines
- Try building the mobile app: `npm run dev:mobile`
- Customize Adam's personality in `packages/core/src/persona.ts`

## Need Help?

- Check the logs in your terminal for error messages
- Ensure all API keys are correctly set in `.env`
- Try running components individually:
  - Server only: `npm run dev:server`
  - Desktop only: `npm run dev:desktop`
