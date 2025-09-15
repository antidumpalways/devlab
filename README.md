# Somnia DevLab

All-in-one developer tool suite for the Somnia blockchain (EVM-compatible L1 with 400k+ TPS and sub-second finality).

## Features

- **Dashboard**: Real-time TPS, success/fail rates, and latency monitoring
- **Event Stream**: Live contract events with filtering and analytics
- **Replay Timeline**: Scrub through block history with state snapshots
- **Profiler**: Function performance analysis (gas, latency, call count)
- **Chaos Mode**: Stress testing with error and transaction flood simulation
- **SDK Docs**: Interactive documentation with code samples

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom Somnia dark neon theme
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Fonts**: Inter (UI) + JetBrains Mono (code/metrics)

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy environment variables: `cp .env.example .env.local`
4. Update `NEXT_PUBLIC_API_URL` in `.env.local`
5. Run development server: `npm run dev`

## Deployment

This project is optimized for Vercel deployment:

1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## API Integration

The frontend connects to the Somnia DevLab backend API. Ensure the API URL is correctly configured in your environment variables.

## Theme

The UI follows Somnia's dark neon cyberpunk aesthetic:
- Background: #0b0f19 (blue-black)
- Primary: #2dd4bf (cyan/teal glow)
- Secondary: #60a5fa (blue glow)
- Typography: Inter + JetBrains Mono
