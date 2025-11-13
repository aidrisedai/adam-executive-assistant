# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Adam is an autonomous executive assistant combining the intelligence and efficiency of Donna and Gretchen from Suits. It's a cross-platform desktop (Electron) and mobile (React Native/Expo) application with an Express backend, using OpenAI for intelligence and Mem0 for contextual memory.

## Commands

### Development

```bash
# Start desktop app + backend server (recommended for full development)
npm run dev

# Start individual apps
npm run dev:desktop    # Desktop app only (Electron + Vite)
npm run dev:mobile     # Mobile app only (Expo)
npm run dev:server     # Backend server only (Express API)
```

### Building

```bash
# Build all workspaces
npm run build

# Build specific workspace
npm run build:desktop
npm run build:mobile
```

### Code Quality

```bash
# Run ESLint
npm run lint
npm run lint:fix       # Auto-fix issues

# Type checking
npm run typecheck      # Check all workspaces

# Formatting
npm run format         # Format with Prettier
npm run format:check   # Check formatting without changing files
```

### Mobile Development

```bash
# From root
npm run dev:mobile

# From apps/mobile
cd apps/mobile
npm run android        # Run on Android
npm run ios           # Run on iOS
npm run web           # Run in web browser

# Production builds
npm run build:android  # Build Android with EAS
npm run build:ios     # Build iOS with EAS
```

### Package Development

```bash
# Watch mode for individual packages during development
cd packages/core && npm run dev
cd packages/memory-mem0 && npm run dev
cd packages/shared && npm run dev
```

## Architecture

### Monorepo Structure

This is an npm workspaces monorepo with the following structure:

- **`apps/desktop`** - Electron desktop app using Vite + React + TypeScript
- **`apps/mobile`** - React Native mobile app using Expo Router
- **`packages/core`** - Core assistant logic and Adam's persona/personality
- **`packages/memory-mem0`** - Mem0 API client wrapper for memory management
- **`packages/shared`** - Shared TypeScript types and utilities
- **`server`** - Express backend API for calendar/email integrations and sync

### Key Architectural Patterns

**Adam's Persona System** (`packages/core/src/persona.ts`)
- Adam's personality is defined in `ADAM_PERSONA` - a character inspired by Donna/Gretchen from Suits
- System prompt defines traits: proactive, direct, witty, loyal, organized
- Example responses guide the tone and style of interactions
- `DEFAULT_INSTRUCTIONS` provide guidelines for day planning and notifications

**Assistant Core** (`packages/core/src/assistant.ts`)
- `AdamAssistant` class is the main interface for Adam's intelligence
- Combines OpenAI (GPT-4) for conversational AI with Mem0 for contextual memory
- Key methods:
  - `chat()` - Conversational interface with memory-enhanced context
  - `generateDayPlan()` - Creates daily briefings from calendar events and tasks
  - `rememberFact()` / `recallMemories()` - Memory management
  - `getGreeting()` - Context-aware greetings based on time and memory

**Memory Management** (`packages/memory-mem0`)
- Wraps Mem0 API for persistent, contextual memory across sessions
- Stores conversation history, user preferences, relationships, and facts
- Enables Adam to "remember" context from previous interactions

**Shared Types** (`packages/shared/src/types.ts`)
- Domain types: `Task`, `CalendarEvent`, `Message`, `DayPlan`, `Notification`, `Memory`
- Used across all apps and packages for type safety

**Backend Server** (`server/src`)
- Express API with routes for Adam interactions and health checks
- Handles calendar/email integrations
- Enables sync between desktop and mobile apps

### Dependencies Between Packages

```
apps/desktop    → @adam/core, @adam/shared
apps/mobile     → @adam/core, @adam/shared
server          → @adam/core, @adam/shared, @adam/memory-mem0
packages/core   → @adam/shared, @adam/memory-mem0
packages/memory-mem0 → @adam/shared
packages/shared → (no dependencies)
```

## Environment Setup

1. Copy `.env.example` to `.env`
2. Required API keys:
   - `OPENAI_API_KEY` - For Adam's conversational intelligence
   - `MEM0_API_KEY` - For memory management
   - `USER_ID` - Unique identifier for Mem0 data
3. Optional: Calendar provider (Google/Microsoft) credentials
4. Optional: Email provider (Gmail/Outlook) credentials
5. Optional: Expo push notification credentials for mobile

## TypeScript Configuration

- Root `tsconfig.base.json` with strict mode enabled
- Each workspace has its own `tsconfig.json` extending the base
- Composite project references for fast incremental builds
- Strict type checking: `noImplicitAny`, `strictNullChecks`, etc.

## Development Notes

### Working with the Monorepo

- Install dependencies from root: `npm install` (installs for all workspaces)
- When making changes to shared packages, they're automatically reflected in apps (npm workspaces linking)
- Build packages before building apps if you encounter import errors

### Adam's Personality

When modifying Adam's behavior:
- Edit `ADAM_PERSONA` in `packages/core/src/persona.ts` for personality traits
- Update `DEFAULT_INSTRUCTIONS` for planning and notification guidelines
- Keep the tone direct, efficient, and witty (inspired by Suits characters)

### Adding New Features

1. Add types to `packages/shared/src/types.ts`
2. Implement logic in `packages/core`
3. Expose via backend API in `server/src/routes`
4. Integrate into desktop/mobile UI

### State Management

- Both desktop and mobile apps use **Zustand** for state management
- Keep state minimal and derive computed values when possible

### Code Style

- ESLint config uses recommended rules for TypeScript and React
- Prettier for formatting (run `npm run format` before committing)
- Unused vars prefixed with `_` are allowed
- `@typescript-eslint/no-explicit-any` is a warning, not an error
