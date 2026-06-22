# RadStudy AI 🩻

Your AI-powered radiology study partner. Built by a rad tech student, for rad tech students.

## Features

- **🤖 AI Tutor Chat** — Ask any radiology question and get clear, conversational explanations
- **📝 Practice Quiz** — 20+ ARRT®-aligned questions with detailed explanations
- **📊 Score Tracking** — Track your accuracy by topic area
- **🎯 Category Filtering** — Focus on specific content areas

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your OpenAI API key
Create a file called `.env.local` in the project root:
```
OPENAI_API_KEY=your-api-key-here
```

Get your API key at: https://platform.openai.com/api-keys

> **Cost estimate:** GPT-4o-mini costs about $0.01 per conversation. Very affordable for development and testing!

### 3. Run the development server
```bash
npm run dev
```

### 4. Open in your browser
Visit [http://localhost:3000](http://localhost:3000)

## Pages

| Page | URL | Description |
|---|---|---|
| Landing Page | `/` | Marketing landing page with features, pricing, FAQ |
| AI Tutor | `/study` | Chat with the AI radiology tutor |
| Practice Quiz | `/quiz` | Practice questions with explanations |

## Tech Stack

- **Next.js 15** — React framework
- **Tailwind CSS** — Styling
- **OpenAI API** (GPT-4o-mini) — AI chat responses
- **No database required** — Everything runs client-side + API routes

## Deploying

### Deploy to Vercel (Free)
1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Add `OPENAI_API_KEY` as an environment variable
4. Deploy!

### Deploy to Netlify
1. Push to GitHub
2. Import at [netlify.com](https://netlify.com)
3. Add environment variable
4. Deploy!

## Legal Disclaimers

RadStudy AI is not affiliated with, endorsed by, or sponsored by the American Registry of Radiologic Technologists® (ARRT®). ARRT® is a registered trademark of The American Registry of Radiologic Technologists®.

This tool is for study purposes only. Consult your program's curriculum and the ARRT® Content Specifications for official exam requirements.

## License

MIT
