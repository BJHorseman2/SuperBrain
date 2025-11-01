# SuperBrain 🧠

**Ask every major AI model the same question. Compare answers side by side.**

A platform that queries GPT-4, Claude, and Gemini simultaneously to help you see where AI models align or make mistakes.

## The Vibe

Built following the v0 philosophy:
- **Interface first** - Clean, minimal UI that gets out of the way
- **Delete everything unnecessary** - No bloat, just the core feature
- **Explain it simply** - One question, multiple AI models, side-by-side comparison
- **Ship a working demo** - It works right now
- **Learn in public** - Open source, simple to understand and extend

## How It Works

1. Type your question
2. Press Enter (or click the button)
3. We ask GPT-4, Claude 3.5 Sonnet, and Gemini Pro simultaneously
4. Compare their responses side-by-side

Perfect for:
- Seeing where AI models agree or disagree
- Finding blind spots in specific models
- Getting multiple perspectives on complex questions
- Research and evaluation

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo>
cd SuperBrain
npm install
```

### 2. Set Up API Keys

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your API keys to `.env.local`:

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_API_KEY=...
```

Get your keys:
- **OpenAI**: https://platform.openai.com/api-keys
- **Anthropic**: https://console.anthropic.com/
- **Google**: https://makersuite.google.com/app/apikey

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI SDK** - GPT-4 integration
- **Anthropic SDK** - Claude integration
- **Google Generative AI** - Gemini integration

## Architecture

```
app/
├── page.tsx          # Main UI - question input & comparison view
├── api/ask/route.ts  # API endpoint - queries all models in parallel
└── layout.tsx        # Root layout

Simple. Clean. Works.
```

## Features

- ✅ Parallel querying - All models at once
- ✅ Real-time loading states
- ✅ Error handling per model
- ✅ Clean, responsive UI
- ✅ Keyboard shortcuts (Enter to submit)

## Roadmap

Ideas for expansion:
- [ ] Add more models (Llama, Mistral, etc.)
- [ ] Save and share comparisons
- [ ] Highlight similarities/differences
- [ ] Export results
- [ ] Rate limit handling
- [ ] Cost tracking

## Why This Exists

Companies spend $10M+ on B2B SaaS but don't have a simple way to validate AI model outputs. This tool helps you:

1. **Find alignment** - Where all models agree
2. **Spot mistakes** - Where models diverge or err
3. **Make informed decisions** - Choose the right model for your use case

## Contributing

This is a learning-in-public project. PRs welcome!

## License

MIT - Do whatever you want with it

---

Built with ❤️ following the v0 philosophy: start with the interface, delete everything unnecessary, explain it simply, ship a working demo, learn in public.
