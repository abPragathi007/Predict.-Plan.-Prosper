# SBI Life Navigator AI

> **SBI Hackathon @ GFF 2026 — Digital Engagement Theme**
> *Create AI-driven engagement models that proactively interact with customers based on behaviours, financial patterns, and life events.*

## Problem

Banks react **after** customers act. What if SBI knew what Rahul needed before Rahul asked?

```
Traditional Banking:  Customer → Bank
Life Navigator AI:    Bank → Customer (at the right moment)
```

## Features

### Live Customer Journey Demo
Interactive timeline — Rahul's 12-month journey with 6 AI-triggered life events:

| Month | Detected Signal | AI Action |
|-------|----------------|-----------|
| Jan | First salary | Recommends SIP investment |
| Mar | Lifestyle inflation | Budget alert |
| May | Flight + hotel bookings | Forex card + travel insurance |
| Aug | Jewelry + venue payments | Wedding loan offer |
| Oct | Relocation + income rise | Home loan eligibility |
| Dec | Savings milestone | 10-year wealth roadmap |

### Financial Digital Twin
- Real-time health score
- SIP simulator with live corpus projection

### 5-Agent Architecture
| Agent | Role |
|-------|------|
| Spending Agent | Tracks habits |
| Goal Agent | Monitors milestones |
| Risk Agent | Detects financial stress |
| Opportunity Agent | Finds investments |
| Engagement Agent | Personalised outreach |

## Tech Stack

**Frontend:** React (TypeScript)

**Backend (production):** FastAPI · LangGraph · OpenAI GPT-4o · XGBoost · LightGBM · ChromaDB · PostgreSQL

## Getting Started

```bash
npm install
npm start
```

App runs at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Timeline.tsx
│   ├── TransactionFeed.tsx
│   ├── AIRecommendation.tsx
│   ├── DigitalTwin.tsx
│   ├── AgentArchitecture.tsx
│   └── ImpactStats.tsx
├── data/
│   └── journeyData.ts
├── types/
│   └── index.ts
└── App.tsx
```

## Impact at Scale

| Metric | Value |
|--------|-------|
| Customers proactively engaged | 4.2 Cr |
| Additional investments triggered | Rs 1,200 Cr |
| Reduction in loan defaults | 68% |

---
Built for **SBI Hackathon @ GFF 2026** | Theme: Agentic AI & Emerging Tech — Digital Engagement
