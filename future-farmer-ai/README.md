# Future Farmer AI

AI-powered agriculture platform for smart farming. Built for hackathon.

## Features

- **AI Farmer Assistant** - Chat with AI for crop advice (Claude API)
- **Weather Dashboard** - 7-day forecast with farming tips (OpenWeatherMap)
- **Market Prices** - Real-time crop price tracking
- **Cost Calculator** - Calculate farming costs and profits
- **Disease Detection** - AI-powered plant disease diagnosis
- **Farmer Marketplace** - Buy/sell agricultural produce

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- ShadCN UI
- NextAuth.js
- MongoDB Atlas
- Claude AI (Anthropic)
- OpenWeatherMap API

## Quick Start

### 1. Install Dependencies

```bash
cd future-farmer-ai
npm install
```

### 2. Setup Environment Variables

Copy the `.env.local` file and add your API keys:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/futurefarmer

# NextAuth
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_ID=your-github-id
GITHUB_SECRET=your-github-secret

# AI
ANTHROPIC_API_KEY=sk-ant-your-key

# Weather
OPENWEATHER_API_KEY=your-openweather-key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Keys Setup

### Claude API (AI Assistant)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create account and generate API key
3. Add to `ANTHROPIC_API_KEY`

### OpenWeatherMap (Weather)
1. Go to [openweathermap.org](https://openweathermap.org/api)
2. Sign up for free account
3. Copy API key to `OPENWEATHER_API_KEY`

### MongoDB Atlas (Database)
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free M0 cluster
3. Get connection string for `MONGODB_URI`

### Google OAuth
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add callback: `http://localhost:3000/api/auth/callback/google`

### GitHub OAuth
1. Go to [github.com/settings/developers](https://github.com/settings/developers)
2. Create new OAuth App
3. Callback: `http://localhost:3000/api/auth/callback/github`

## Project Structure

```
future-farmer-ai/
├── app/
│   ├── (auth)/login/         # Login page
│   ├── (dashboard)/          # Dashboard pages
│   │   ├── chat/             # AI Assistant
│   │   ├── weather/          # Weather forecast
│   │   ├── market/           # Market prices
│   │   ├── calculator/       # Cost calculator
│   │   ├── disease/          # Disease detection
│   │   └── marketplace/      # Farmer marketplace
│   └── api/                  # API routes
├── components/               # React components
├── lib/                      # Utilities
└── models/                   # MongoDB models
```

## Demo

The app works even without some API keys:
- Weather: Shows mock data if API unavailable
- AI Chat: Requires Claude API key
- Other features work with mock data

## Hackathon Notes

- Focus on AI Chat and Weather features (judges love AI!)
- The UI is mobile responsive
- Multi-language support (English/Telugu)
- Built with modern best practices

---

Built with love for farmers
