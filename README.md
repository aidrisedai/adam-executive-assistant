# Adam - Autonomous Executive Assistant

Adam is your personal executive assistant, combining the intelligence and efficiency of Donna and Gretchen from Suits. Built as a cross-platform desktop and mobile application, Adam manages your schedule, sends notifications, plans your day, and maintains contextual memory of your preferences and habits.

## Features

- **Desktop App**: Electron-based cross-platform application (Mac/Windows) with system tray integration
- **Mobile App**: React Native companion app for on-the-go task capture and notifications
- **Intelligent Memory**: Powered by Mem0 for contextual, persistent memory across sessions
- **Day Planning**: Automatic schedule optimization and daily briefings
- **Smart Notifications**: Context-aware reminders and alerts
- **Calendar & Email Integration**: Seamless sync with your existing tools

## Architecture

This is a monorepo containing:

- `apps/desktop` - Electron + React + Vite + TypeScript desktop application
- `apps/mobile` - React Native (Expo) mobile application
- `packages/shared` - Shared types and utilities
- `packages/memory-mem0` - Mem0 client wrapper for memory management
- `packages/core` - Core assistant logic and Adam's personality/persona
- `server` - Backend API for integrations and sync

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- For mobile: Expo CLI
- API keys:
  - **OpenAI API Key** (required) - Get from https://platform.openai.com/api-keys
  - **Mem0 API Key** (required) - Get from https://app.mem0.ai/

### Installation

1. **Clone and install dependencies:**

```bash
git clone <your-repo-url>
cd adam-executive-assistant
npm install
```

2. **Configure environment variables:**

A `.env` file has been created with placeholder values. Edit it with your actual API keys:

```bash
# Edit .env with your favorite editor
nano .env  # or code .env, vim .env, etc.
```

**Required variables:**
- `OPENAI_API_KEY` - Your OpenAI API key
- `MEM0_API_KEY` - Your Mem0 API key  
- `USER_ID` - A unique identifier (can be any string like "user-001")

**Optional variables:**
- Calendar/Email integration credentials
- Expo push notification settings

3. **Build the packages:**

```bash
npm run build
```

### Development

**Option 1: Full Stack (Recommended)**
Run both desktop app and backend server:

```bash
npm run dev
```

This starts:
- Desktop app at http://localhost:5173 (Electron window will open)
- Backend API server at http://localhost:3000

**Option 2: Individual Components**

```bash
# Run just the backend server
npm run dev:server

# Run just the desktop app (requires server to be running)
npm run dev:desktop

# Run mobile app
npm run dev:mobile
```

### Using Adam

1. Start the development environment with `npm run dev`
2. The Adam desktop app will open automatically
3. You'll see a chat interface where you can:
   - Ask Adam questions
   - Get schedule management help
   - Have Adam remember facts about you
   - Get personalized greetings based on context

**Example interactions:**
- "Remember that I prefer morning meetings"
- "What should I focus on today?"
- "Help me plan my day"
- "What did I tell you about my preferences?"

### Testing Without API Keys

If you don't have API keys yet, you can still:
1. Run `npm run dev:desktop` to see the UI
2. The chat will show connection errors, but the interface will work
3. Get your API keys from the links above to enable full functionality

### Build for Production

```bash
# Build all components
npm run build

# Build desktop app for distribution
npm run build:desktop

# Build mobile app with EAS
npm run build:android
npm run build:ios
```

## License

MIT
