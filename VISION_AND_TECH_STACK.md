# 🚀 CodeNexus — Full Project Vision & Tech Stack Guide

> Written by Gemini for Shiva | Feb 2026

---
> **Role:** You are an Expert Full-Stack Developer & UI/UX Designer.
> **Goal:** Build a production-ready, scalable, and beautiful web application.
> **Strict Rule:** Do not cut corners. Write complete, type-safe, and error-handled code.

## 🧠 What You Are Building

**CodeNexus** is a **Unified Coding Progress & Smart Practice Coach** — a single dashboard that connects all your competitive programming profiles in one place, analyzes your strengths and weaknesses by topic, and automatically generates a personalized daily practice plan to help you grow as a developer.

Think of it as: **Spotify Wrapped + LeetCode + a personal coding coach** — all in one app.

---

## 🎯 The Core Problem You're Solving

Competitive programmers actively use **multiple platforms** (LeetCode, GFG, Codeforces, CodeChef) but:
- There's **no single dashboard** to see all their progress
- They **don't know which topics** are weak vs strong
- There's **no personalized daily plan** to guide what to practice next
- Progress feels **invisible and unmotivating**

**CodeNexus fixes all of this.**

---

## ✨ Features Breakdown

### 1. 🔐 Authentication (Clerk)
- Email + Password signup/login via **Clerk** (pre-built UI components)
- Social logins (Google, GitHub) — one-click enable in Clerk dashboard
- Session management handled entirely by Clerk (no manual JWT/bcrypt)
- Protected routes via Clerk middleware

### 2. 🔗 Platform Integration
Connect your usernames from:
| Platform | What's Tracked |
|---|---|
| LeetCode | Total solved, Easy/Medium/Hard, Streak |
| GeeksForGeeks | Total solved, difficulty split |
| Codeforces | Rating, solved count |
| CodeChef | Rating, contest history |

> **Future:** Real API scraping / OAuth for live data sync

### 3. 📊 Unified Dashboard
- Combined total problems solved
- Platform-wise breakdown cards
- **Difficulty Pie Chart** (Easy / Medium / Hard)
- **Weekly/Monthly Progress Bar Chart**
- **Topic coverage heatmap**
- Current streak counter

### 4. 🧠 Topic Intelligence Engine
Scoring algorithm:
```
strength_score = solved_count × 10 × recency_multiplier
```
- Detects **weak topics** (low score)
- Highlights **neglected topics** (not practiced recently)
- Surfaces **high-priority** areas to improve

### 5. 📅 Smart Daily Practice Planner
Auto-generates a daily plan:
- **2 problems** from your weakest topics
- **1 revision problem** from an area you haven't touched in a while
- Task completion tracking (pending → done)
- Weekly overview with focus areas

---

## 🏗️ Recommended Tech Stack (2026, Modern & Fully Free)

### 🖥️ Frontend

| Technology | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router) | SSR, SEO, file-based routing, Vercel-native, industry standard |
| Language | **TypeScript** | Type safety, better DX, catches bugs early |
| Styling | **Tailwind CSS v3** | Fast, utility-first, perfect with the design system |
| UI Components | **shadcn/ui** | Beautiful, accessible, copy-paste components |
| Animations | **Framer Motion** | Smooth entry animations, hover effects, 3D card tilt, spring physics |
| Charts | **Recharts** | Lightweight React-native Radar, Line, and Bar charts |
| Icons | **lucide-react** | Consistent, minimal icon set used throughout |
| Forms | **React Hook Form + Zod** | Best form validation combo in React |
| Auth | **Clerk** (`@clerk/nextjs`) | Pre-built Sign-In/Up UI, session management, social logins, middleware |
| Backend + DB | **Convex** | Real-time reactive backend, TypeScript server functions, built-in database |
| Routing | Built into Next.js App Router | No react-router needed |

---

### 🎨 Design System

The frontend uses a **premium dark glassmorphism aesthetic** with the following design tokens:

#### Color Palette
| Token | Value | Usage |
|---|---|---|
| Background | `#000000` (pure black) | Page background |
| Primary Accent | `#ff7b00` (orange) | Buttons, highlights, gradients, glows |
| Card Background | `rgba(255,255,255,0.05)` | Glassmorphism cards |
| Card Border | `rgba(255,255,255,0.10)` | Subtle card outlines |
| Text Primary | `#ffffff` | Headings, key values |
| Text Secondary | `rgba(255,255,255,0.50)` | Subtitles, labels |
| Easy (green) | `#22c55e` | Easy difficulty, success states |
| Medium (yellow) | `#eab308` | Medium difficulty, warnings |
| Hard (red) | `#ef4444` | Hard difficulty, error states |

#### Typography
| Usage | Font | Weight |
|---|---|---|
| Headings (h1–h6) | **Orbitron** (Google Fonts) | 700–900 (Bold/Black) |
| Body text | **Roboto** (Google Fonts) | 300–500 |

#### Key UI Patterns
- **`.glass-card`** — `bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl` — used for every card/panel
- **`.text-gradient`** — Orange gradient text (`from-orange-400 via-orange-500 to-orange-600`) on key words in section headings
- **`.btn-primary`** — Solid orange CTA button with hover glow (`shadow-orange-500/25`)
- **`.btn-secondary`** — Translucent white button with border
- **`.progress-bar` / `.progress-bar-fill`** — Animated orange gradient fill bars
- **`.topic-tag`** — Pill badges with `bg-white/10` for topic labels
- **Neon glow on hover** — Orange `box-shadow` glow effect on interactive cards

#### Animation Philosophy
All animations are handled by **Framer Motion**:
| Pattern | Implementation |
|---|---|
| Section entry | `initial={{ opacity: 0, y: 30 }}` → `animate` when `useInView` triggers |
| Card entry | Staggered `delay` per card index (e.g. `delay: index * 0.1`) |
| Stat counters | Count-up animation on scroll-into-view |
| Hero card | 3D mouse-tracking tilt via `useMotionValue` + `useSpring` + `useTransform` |
| Platform badges | Spring-physics `rotateZ` reveal |
| Button interactions | `whileHover={{ scale: 1.05 }}` + `whileTap={{ scale: 0.95 }}` |

#### Custom CSS Utilities (`globals.css`)
```css
/* Animations */
.animate-float       → 4s vertical bobbing (hero profile avatar)
.animate-pulse-glow  → 2s orange box-shadow pulse
.animate-slide-up    → cubic-bezier(0.19,1,0.22,1) slide entrance
.animate-fade-in     → simple opacity fade
.animate-scale-in    → scale 0.9→1 entrance
.streak-flame        → scale + brightness pulse for streak icon

/* 3D */
.perspective-1000    → perspective: 1000px
.preserve-3d         → transform-style: preserve-3d

/* Scrollbar */
Custom scrollbar: dark track (#0a0a0a), dark thumb (#333), orange on hover (#ff7b00)

/* Selection */
Text selection: orange-tinted background (rgba(255,123,0,0.3))
```

#### Page Sections (current `page.tsx`)
| Section | Component | Purpose |
|---|---|---|
| Navigation | `Navigation.tsx` | Fixed floating pill nav with active link indicator |
| Hero | `Hero.tsx` | Landing with 3D profile card + platform connections |
| Dashboard Stats | `StatsMatrix.tsx` | Animated stat cards + difficulty + platform breakdown |
| Topic Intelligence | `TopicMastery.tsx` | Radar chart + topic list + weakness detection |
| Practice Planner | `PracticeEngine.tsx` | Daily plan, revision queue, smart recommendations |
| Contest Analytics | `ContestAnalytics.tsx` | Contest history and rating progression |
| Leaderboard | `Leaderboard.tsx` | Rankings and gamification |
| Footer | `Footer.tsx` | Links and branding |

### ⚙️ Backend + Database — **Convex**

| Technology | Choice | Why |
|---|---|---|
| Platform | **Convex** | Reactive backend-as-a-service with built-in document database |
| Language | **TypeScript** | Same language as frontend — fully end-to-end type-safe |
| Auth Integration | **Clerk** (via `@clerk/nextjs`) | First-class Convex + Clerk integration |
| Database | **Convex DB** (built-in) | Document database with schema validation, real-time subscriptions |
| Server Functions | **Convex queries/mutations/actions** | Queries (read), mutations (write), actions (external API calls) |
| Scheduling | **Convex Cron Jobs** | Built-in scheduled functions for daily plan auto-generation |
| External APIs | **Convex HTTP Actions** | `fetch()` for calling LeetCode, Codeforces, etc. APIs |
| Free Tier | Generous | Enough for MVP and early users |

> ✅ **Why Convex over FastAPI + Supabase?**
> - **One language** (TypeScript everywhere) — no mental context switching
> - **Real-time by default** — dashboard stats update live without polling
> - **No ORM, no SQL** — Convex handles the database with type-safe schema
> - **No server hosting** — no Render, no cold starts, no CORS config
> - **First-class Clerk support** — 5-line integration

> ⚠️ **Note for Phase 5 (Real Scraping):** For heavy HTML scraping (GFG), a small external serverless function may be needed. Convex HTTP Actions handle API calls (Codeforces, LeetCode GraphQL) perfectly.

---

## 🗂️ Recommended Project Structure (Next.js + Convex + Clerk)

```
CodeNexus/
├── app/                          # Next.js 15 App Router
│   ├── (auth)/
│   │   ├── sign-in/[[...sign-in]]/page.tsx   # Clerk SignIn
│   │   └── sign-up/[[...sign-up]]/page.tsx   # Clerk SignUp
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx
│   │   ├── platforms/page.tsx
│   │   ├── topics/page.tsx
│   │   └── planner/page.tsx
│   ├── layout.tsx                # ClerkProvider + ConvexProvider wrapper
│   └── page.tsx                  # Landing page
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── charts/                   # Recharts wrappers
│   ├── landing/                  # Landing page sections
│   └── dashboard/                # Dashboard feature components
│
├── convex/                       # Convex backend (TypeScript)
│   ├── _generated/               # Auto-generated Convex types
│   ├── schema.ts                 # Database schema definition
│   ├── auth.config.ts            # Clerk integration config
│   ├── users.ts                  # User queries/mutations
│   ├── platforms.ts              # Platform data queries/mutations
│   ├── topicEngine.ts            # Topic intelligence scoring logic
│   ├── plannerEngine.ts          # Daily plan generation logic
│   ├── crons.ts                  # Scheduled jobs (daily plan auto-gen)
│   └── http.ts                   # HTTP actions (external API calls)
│
├── lib/
│   └── utils.ts                  # Shared utility functions
│
├── proxy.ts                       # Clerk middleware (clerkMiddleware)
├── tailwind.config.ts
├── convex.json                    # Convex project config (auto-generated)
└── README.md
```

---

## 🚀 Deployment (100% Free)

| Service | What to Deploy | Free Tier |
|---|---|---|
| **Vercel** | Next.js Frontend | ✅ Always free, perfect for Next.js |
| **Convex** | Backend + Database (auto-deployed) | ✅ Generous free tier, no manual hosting |
| **Clerk** | Authentication | ✅ Free up to 10,000 MAU |

> **Production setup:** Vercel (frontend) + Convex (backend + DB) + Clerk (auth) = **$0/month** for early users

---

## 🗺️ Development Roadmap

### Phase 1 — Foundation & Auth
- [ ] Scaffold Next.js 15 project with Convex + Clerk
- [ ] Clerk auth (sign-in/sign-up with pre-built UI)
- [ ] Convex schema definition (users, platforms, topics, plans)
- [ ] Landing page with all sections
- [ ] Protected dashboard shell

### Phase 2 — Core Features (MVP)
- [ ] Platform username storage (Convex mutations)
- [ ] Simulated stats sync
- [ ] Dashboard with charts (Recharts)
- [ ] Topic intelligence engine (Convex server functions)
- [ ] Smart daily practice planner (Convex cron jobs)

### Phase 3 — Real Data Integration
- [ ] LeetCode GraphQL API integration (Convex HTTP actions)
- [ ] Codeforces public API integration
- [ ] GFG scraper (external serverless function if needed)
- [ ] Real streak tracking from activity history

### Phase 4 — Social / Gamification
- [ ] Public profile pages (share your progress)
- [ ] Leaderboard among friends
- [ ] Badges & achievements
- [ ] Weekly challenge mode

### Phase 5 — AI Coach
- [ ] GPT-based "explain this topic" button
- [ ] AI-suggested problem recommendations
- [ ] Resume skill gap analysis

---

## ⚡ Quick Start (How to Run Right Now)

### 1. Scaffold the project
```bash
cd CodeNexus
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --eslint
```

### 2. Install dependencies
```bash
npm install convex @clerk/nextjs recharts framer-motion lucide-react
npm install react-hook-form zod @hookform/resolvers
npx shadcn@latest init
```

### 3. Initialize Convex
```bash
npx convex dev
```
> This creates the `convex/` folder and connects to your Convex project.

### 4. Run the app
```bash
# Terminal 1: Convex dev server (watches for backend changes)
npx convex dev

# Terminal 2: Next.js dev server
npm run dev
```
App → http://localhost:3000

---

## 🔑 Environment Variables Needed

### `.env.local`
```env
# Convex
CONVEX_DEPLOYMENT=dev:your-deployment-name        # Auto-set by `npx convex dev`
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud

# Clerk (OPTIONAL — keyless mode works without these!)
# Add these only after claiming your app at clerk.com
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
# CLERK_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

---

*Last updated: Feb 24, 2026 by Gemini — Updated to Convex + Clerk stack*
