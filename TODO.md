# ✅ CodeNexus — Complete Task Breakdown

> Stack: **Next.js 15 + Convex + Clerk** | Last updated: Feb 24, 2026

---
> **Role:** You are an Expert Full-Stack Developer & UI/UX Designer.
> **Goal:** Build a production-ready, scalable, and beautiful web application.
> **Strict Rule:** Do not cut corners. Write complete, type-safe, and error-handled code.

## 📁 Phase 0 — Project Scaffolding

- [ ] **0.1 Initialize Next.js 15 project**
  - [ ] 0.1.1 Run `~npx create-next-app@latest~ . --typescript --tailwind --app --no-src-dir --eslint`
  - [ ] 0.1.2 Verify generated structure
    - [ ] 0.1.2.1 `app/` folder exists with `layout.tsx`, `page.tsx`, `globals.css`
    - [ ] 0.1.2.2 `tailwind.config.ts` exists
    - [ ] 0.1.2.3 `tsconfig.json` exists
    - [ ] 0.1.2.4 `package.json` has correct scripts (`dev`, `build`, `start`, `lint`)
  - [ ] 0.1.3 Run `npm run dev` → verify `localhost:3000` loads default Next.js page

- [ ] **0.2 Install dependencies**
  - [ ] 0.2.1 Backend + Auth
    - [ ] 0.2.1.1 `npm install convex`
    - [ ] 0.2.1.2 `npm install @clerk/nextjs`
  - [ ] 0.2.2 UI + Design
    - [ ] 0.2.2.1 `npm install framer-motion`
    - [ ] 0.2.2.2 `npm install lucide-react`
    - [ ] 0.2.2.3 `npm install recharts`
  - [ ] 0.2.3 Forms + Validation
    - [ ] 0.2.3.1 `npm install react-hook-form`
    - [ ] 0.2.3.2 `npm install zod`
    - [ ] 0.2.3.3 `npm install @hookform/resolvers`
  - [ ] 0.2.4 shadcn/ui setup
    - [ ] 0.2.4.1 Run `npx shadcn@latest init`
    - [ ] 0.2.4.2 Select style: "New York"
    - [ ] 0.2.4.3 Add initial components: `npx shadcn@latest add button card input badge`

- [ ] **0.3 Initialize Convex**
  - [ ] 0.3.1 Run `npx convex dev`
    - [ ] 0.3.1.1 Create Convex account if prompted
    - [ ] 0.3.1.2 Create new project "codetrack"
    - [ ] 0.3.1.3 Select team/org
  - [ ] 0.3.2 Verify auto-generated files
    - [ ] 0.3.2.1 `convex/` folder created
    - [ ] 0.3.2.2 `convex/_generated/` types exist
    - [ ] 0.3.2.3 `.env.local` updated with `CONVEX_DEPLOYMENT` and `NEXT_PUBLIC_CONVEX_URL`

- [ ] **0.4 Setup design system**
  - [ ] 0.4.1 Configure `globals.css`
    - [ ] 0.4.1.1 Set CSS variables
      - [ ] Background: `--bg: #000000`
      - [ ] Accent: `--accent: #ff7b00`
      - [ ] Card BG: `--card-bg: rgba(255,255,255,0.05)`
      - [ ] Card Border: `--card-border: rgba(255,255,255,0.10)`
      - [ ] Text Primary: `--text-primary: #ffffff`
      - [ ] Text Secondary: `--text-secondary: rgba(255,255,255,0.50)`
    - [ ] 0.4.1.2 Add `.glass-card` class
      - [ ] `background: rgba(255,255,255,0.05)`
      - [ ] `backdrop-filter: blur(20px)`
      - [ ] `border: 1px solid rgba(255,255,255,0.10)`
      - [ ] `border-radius: 12px`
    - [ ] 0.4.1.3 Add `.text-gradient` class (orange `from-orange-400 via-orange-500 to-orange-600`)
    - [ ] 0.4.1.4 Add `.btn-primary` (solid orange, hover glow `shadow-orange-500/25`)
    - [ ] 0.4.1.5 Add `.btn-secondary` (translucent white, border)
    - [ ] 0.4.1.6 Add `.progress-bar` and `.progress-bar-fill` (animated orange gradient)
    - [ ] 0.4.1.7 Add `.topic-tag` pill badge style
  - [ ] 0.4.2 Add animation keyframes
    - [ ] 0.4.2.1 `animate-float` → 4s vertical bobbing
    - [ ] 0.4.2.2 `animate-pulse-glow` → 2s orange box-shadow pulse
    - [ ] 0.4.2.3 `animate-slide-up` → cubic-bezier slide entrance
    - [ ] 0.4.2.4 `animate-fade-in` → opacity 0→1
    - [ ] 0.4.2.5 `animate-scale-in` → scale 0.9→1
    - [ ] 0.4.2.6 `streak-flame` → scale + brightness pulse
  - [ ] 0.4.3 Add 3D helpers
    - [ ] 0.4.3.1 `.perspective-1000` → `perspective: 1000px`
    - [ ] 0.4.3.2 `.preserve-3d` → `transform-style: preserve-3d`
  - [ ] 0.4.4 Custom scrollbar (dark track `#0a0a0a`, dark thumb `#333`, orange hover `#ff7b00`)
  - [ ] 0.4.5 Text selection highlight (orange tinted `rgba(255,123,0,0.3)`)

- [ ] **0.5 Configure `tailwind.config.ts`**
  - [ ] 0.5.1 Extend `fontFamily`
    - [ ] 0.5.1.1 `heading: ['Orbitron', 'sans-serif']`
    - [ ] 0.5.1.2 `body: ['Roboto', 'sans-serif']`
  - [ ] 0.5.2 Extend `colors`
    - [ ] 0.5.2.1 `accent: '#ff7b00'`
    - [ ] 0.5.2.2 `easy: '#22c55e'`
    - [ ] 0.5.2.3 `medium: '#eab308'`
    - [ ] 0.5.2.4 `hard: '#ef4444'`
  - [ ] 0.5.3 Extend `boxShadow`
    - [ ] 0.5.3.1 `'glow-orange': '0 0 20px rgba(255,123,0,0.25)'`

- [ ] **0.6 Setup Google Fonts in `app/layout.tsx`**
  - [ ] 0.6.1 Import Orbitron from `next/font/google`
  - [ ] 0.6.2 Import Roboto from `next/font/google`
  - [ ] 0.6.3 Apply font CSS variables to `<html>` tag

- [ ] **0.7 Environment variables**
  - [ ] 0.7.1 Add Clerk keys to `.env.local`
    - [ ] 0.7.1.1 `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx`
    - [ ] 0.7.1.2 `CLERK_SECRET_KEY=sk_test_xxx`
  - [ ] 0.7.2 Add Clerk URL config
    - [ ] 0.7.2.1 `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
    - [ ] 0.7.2.2 `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
    - [ ] 0.7.2.3 `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard`
    - [ ] 0.7.2.4 `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard`
  - [ ] 0.7.3 Verify `.env.local` is listed in `.gitignore`

---

## 🔐 Phase 1 — Authentication (Clerk)

> ⚡ **Keyless Mode:** No Clerk account needed to start! Clerk auto-generates temp keys on first run. Claim the app later when ready.

- [ ] **1.1 Install Clerk SDK**
  - [ ] 1.1.1 Run `npm install @clerk/nextjs@latest`
  - [ ] 1.1.2 Do NOT create a Clerk account yet — keyless mode handles it

- [ ] **1.2 Create middleware (`proxy.ts`)**
  - [ ] 1.2.1 Create `proxy.ts` at project root (or `src/proxy.ts` if using src dir)
  - [ ] 1.2.2 Import `clerkMiddleware` from `@clerk/nextjs/server`
  - [ ] 1.2.3 Export default `clerkMiddleware()` (bare, no route matcher needed initially)
  - [ ] 1.2.4 Export `config` with `matcher`:
    - [ ] 1.2.4.1 Skip Next.js internals and static files: `'/((?!_next|[^?]*\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)'`
    - [ ] 1.2.4.2 Always run for API routes: `'/(api|trpc)(.*)'`

- [ ] **1.3 Wrap app with ClerkProvider (`app/layout.tsx`)**
  - [ ] 1.3.1 Import `ClerkProvider` from `@clerk/nextjs`
  - [ ] 1.3.2 Import `SignInButton`, `SignUpButton`, `SignedIn`, `SignedOut`, `UserButton` from `@clerk/nextjs`
  - [ ] 1.3.3 Wrap `<html>` with `<ClerkProvider>`
  - [ ] 1.3.4 Add header with auth buttons:
    - [ ] 1.3.4.1 `<SignedOut>` → `<SignInButton />` + `<SignUpButton />`
    - [ ] 1.3.4.2 `<SignedIn>` → `<UserButton />`

- [ ] **1.4 Add Convex provider alongside Clerk**
  - [ ] 1.4.1 Create `app/providers.tsx` (`"use client"`)
  - [ ] 1.4.2 Import `ClerkProvider` from `@clerk/nextjs`
  - [ ] 1.4.3 Import `ConvexProviderWithClerk` from `convex/react-clerk`
  - [ ] 1.4.4 Import `useAuth` from `@clerk/nextjs`
  - [ ] 1.4.5 Import `ConvexReactClient` from `convex/react`
  - [ ] 1.4.6 Create Convex client: `new ConvexReactClient(NEXT_PUBLIC_CONVEX_URL)`
  - [ ] 1.4.7 Export `Providers` component:
    - [ ] 1.4.7.1 Outer: `<ClerkProvider>` (no publishableKey needed — keyless mode)
    - [ ] 1.4.7.2 Inner: `<ConvexProviderWithClerk client={convex} useAuth={useAuth}>`
  - [ ] 1.4.8 Use `<Providers>` in `app/layout.tsx` wrapping `{children}`

- [ ] **1.5 First run & keyless mode verification**
  - [ ] 1.5.1 Run `npm run dev`
  - [ ] 1.5.2 See Clerk keyless mode indicator in bottom-right corner
  - [ ] 1.5.3 Click `<SignUpButton>` → Clerk sign-up flow opens
  - [ ] 1.5.4 Sign up with email — verify account is created
  - [ ] 1.5.5 `<UserButton>` appears after sign-in (avatar + sign-out menu)

- [ ] **1.6 Claim Clerk application (when ready)**
  - [ ] 1.6.1 Click "Claim application" in the keyless mode prompt
  - [ ] 1.6.2 Create/log into Clerk account
  - [ ] 1.6.3 App is linked to Clerk Dashboard
  - [ ] 1.6.4 Optionally add `.env.local` keys for explicit config:
    - [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx`
    - [ ] `CLERK_SECRET_KEY=sk_test_xxx`

- [ ] **1.7 Add auth to Navigation component**
  - [ ] 1.7.1 Import from `@clerk/nextjs`:
    - [ ] `SignInButton`, `SignUpButton`, `SignedIn`, `SignedOut`, `UserButton`
  - [ ] 1.7.2 For unauthenticated users (`<SignedOut>`):
    - [ ] 1.7.2.1 `<SignInButton />` styled as text link
    - [ ] 1.7.2.2 `<SignUpButton />` styled as orange CTA button ("Get Started")
  - [ ] 1.7.3 For authenticated users (`<SignedIn>`):
    - [ ] 1.7.3.1 "Dashboard" link → `/dashboard`
    - [ ] 1.7.3.2 `<UserButton />` (avatar + sign-out dropdown)

- [ ] **1.8 Optional: Custom Sign-In / Sign-Up pages (later polish)**
  - [ ] 1.8.1 Create `app/(auth)/sign-in/[[...sign-in]]/page.tsx`
    - [ ] 1.8.1.1 Dark full-page layout (`bg-black`, centered)
    - [ ] 1.8.1.2 CodeNexus logo in Orbitron font above
    - [ ] 1.8.1.3 Orange glow backdrop behind card
    - [ ] 1.8.1.4 Clerk `<SignIn />` with `appearance` prop (dark theme, orange accent)
  - [ ] 1.8.2 Create `app/(auth)/sign-up/[[...sign-up]]/page.tsx`
    - [ ] 1.8.2.1 Same layout as sign-in
    - [ ] 1.8.2.2 Clerk `<SignUp />` component
  - [ ] 1.8.3 Set env vars for custom pages:
    - [ ] `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
    - [ ] `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`

- [ ] **1.9 Protect dashboard routes**
  - [ ] 1.9.1 Use `auth()` from `@clerk/nextjs/server` in server components (must `await`)
  - [ ] 1.9.2 Verify `/dashboard` redirects to sign-in when not authenticated
  - [ ] 1.9.3 Verify signed-in users can access `/dashboard`

- [ ] **1.10 Test complete auth flow**
  - [ ] 1.10.1 Landing page loads without auth
  - [ ] 1.10.2 Sign up works → user created
  - [ ] 1.10.3 Sign in works → redirects to dashboard
  - [ ] 1.10.4 Sign out works → back to landing
  - [ ] 1.10.5 Protected routes redirect unauthenticated users
  - [ ] 1.10.6 `<UserButton />` shows in navbar when signed in

---

## ⚙️ Phase 2 — Convex Backend

- [ ] **2.1 Database schema (`convex/schema.ts`)**
  - [ ] 2.1.1 Define `users` table
    - [ ] 2.1.1.1 `clerkId` (string, indexed)
    - [ ] 2.1.1.2 `name` (string)
    - [ ] 2.1.1.3 `email` (string)
    - [ ] 2.1.1.4 `imageUrl` (string, optional)
    - [ ] 2.1.1.5 `createdAt` (number, timestamp)
  - [ ] 2.1.2 Define `platformProfiles` table
    - [ ] 2.1.2.1 `userId` (Id reference to users)
    - [ ] 2.1.2.2 `platform` (string: "leetcode" | "gfg" | "codeforces" | "codechef")
    - [ ] 2.1.2.3 `username` (string)
    - [ ] 2.1.2.4 `stats` (object)
      - [ ] `totalSolved` (number)
      - [ ] `easySolved` (number, optional)
      - [ ] `mediumSolved` (number, optional)
      - [ ] `hardSolved` (number, optional)
      - [ ] `rating` (number, optional)
      - [ ] `streak` (number, optional)
    - [ ] 2.1.2.5 `lastSynced` (number, timestamp)
  - [ ] 2.1.3 Define `topicScores` table
    - [ ] 2.1.3.1 `userId` (Id reference)
    - [ ] 2.1.3.2 `topic` (string: "Arrays", "DP", "Graphs", etc.)
    - [ ] 2.1.3.3 `solvedCount` (number)
    - [ ] 2.1.3.4 `lastPracticed` (number, timestamp)
    - [ ] 2.1.3.5 `strengthScore` (number, computed)
  - [ ] 2.1.4 Define `dailyPlans` table
    - [ ] 2.1.4.1 `userId` (Id reference)
    - [ ] 2.1.4.2 `date` (string, "YYYY-MM-DD")
    - [ ] 2.1.4.3 `tasks` (array of objects)
      - [ ] Each task: `topic`, `problem`, `platform`, `difficulty`, `type` ("weak" | "revision"), `completed` (boolean)
    - [ ] 2.1.4.4 `status` ("pending" | "in-progress" | "completed")
  - [ ] 2.1.5 Define `contestHistory` table
    - [ ] 2.1.5.1 `userId` (Id reference)
    - [ ] 2.1.5.2 `platform` (string)
    - [ ] 2.1.5.3 `contestName` (string)
    - [ ] 2.1.5.4 `rank` (number)
    - [ ] 2.1.5.5 `ratingChange` (number)
    - [ ] 2.1.5.6 `date` (number, timestamp)

- [ ] **2.2 Clerk integration (`convex/auth.config.ts`)**
  - [ ] 2.2.1 Export auth config with Clerk provider
  - [ ] 2.2.2 Set `domain` to your Clerk frontend API URL
  - [ ] 2.2.3 Set `applicationID` to `convex`

- [ ] **2.3 User functions (`convex/users.ts`)**
  - [ ] 2.3.1 `createOrGetUser` mutation
    - [ ] 2.3.1.1 Get identity from `ctx.auth.getUserIdentity()`
    - [ ] 2.3.1.2 Check if user already exists by `clerkId`
    - [ ] 2.3.1.3 If not exists → insert new user with Clerk profile data
    - [ ] 2.3.1.4 Return userId
  - [ ] 2.3.2 `getUser` query
    - [ ] 2.3.2.1 Get identity from auth
    - [ ] 2.3.2.2 Look up user by `clerkId`
    - [ ] 2.3.2.3 Return user document
  - [ ] 2.3.3 `updateUser` mutation
    - [ ] 2.3.3.1 Accept partial user fields (name, imageUrl)
    - [ ] 2.3.3.2 Patch user document

- [ ] **2.4 Platform functions (`convex/platforms.ts`)**
  - [ ] 2.4.1 `savePlatformUsername` mutation
    - [ ] 2.4.1.1 Validate platform name (must be one of 4 supported)
    - [ ] 2.4.1.2 Check if profile already exists for this user+platform
    - [ ] 2.4.1.3 If exists → update username
    - [ ] 2.4.1.4 If not → insert new platformProfile
  - [ ] 2.4.2 `getPlatformProfiles` query
    - [ ] 2.4.2.1 Fetch all profiles for current user
    - [ ] 2.4.2.2 Return array of { platform, username, stats, lastSynced }
  - [ ] 2.4.3 `syncPlatformData` action
    - [ ] 2.4.3.1 Accept platform + username
    - [ ] 2.4.3.2 For now: generate simulated stats (random solved counts)
    - [ ] 2.4.3.3 Update platformProfile with new stats
    - [ ] 2.4.3.4 Set `lastSynced` to current timestamp
  - [ ] 2.4.4 `removePlatformProfile` mutation
    - [ ] 2.4.4.1 Delete profile by platform + userId

- [ ] **2.5 Topic intelligence engine (`convex/topicEngine.ts`)**
  - [ ] 2.5.1 Define topic list constant
    - [ ] Arrays, Strings, Linked Lists, Trees, Graphs, DP, Greedy, Binary Search, Stack/Queue, Hashing, Math, Backtracking, Sorting, Two Pointers, Sliding Window, Bit Manipulation
  - [ ] 2.5.2 `calculateStrength` helper function
    - [ ] 2.5.2.1 Formula: `solvedCount × 10 × recencyMultiplier`
    - [ ] 2.5.2.2 Recency multiplier logic:
      - [ ] Last practiced < 3 days ago → `1.0`
      - [ ] Last practiced 3–7 days ago → `0.8`
      - [ ] Last practiced 7–14 days ago → `0.5`
      - [ ] Last practiced 14–30 days ago → `0.3`
      - [ ] Last practiced > 30 days ago → `0.1`
  - [ ] 2.5.3 `getTopicScores` query
    - [ ] 2.5.3.1 Fetch all topic scores for user
    - [ ] 2.5.3.2 Recalculate strength scores
    - [ ] 2.5.3.3 Sort by strength (ascending = weakest first)
    - [ ] 2.5.3.4 Return with labels: "strong", "moderate", "weak", "neglected"
  - [ ] 2.5.4 `getWeakTopics` query
    - [ ] 2.5.4.1 Filter topics with score < threshold (e.g., < 30)
    - [ ] 2.5.4.2 Return sorted weakest first
  - [ ] 2.5.5 `getNeglectedTopics` query
    - [ ] 2.5.5.1 Filter topics not practiced in > 14 days
    - [ ] 2.5.5.2 Return sorted by last practiced date
  - [ ] 2.5.6 `updateTopicScore` mutation
    - [ ] 2.5.6.1 Increment solved count
    - [ ] 2.5.6.2 Update lastPracticed to now
    - [ ] 2.5.6.3 Recalculate strength score

- [ ] **2.6 Practice planner engine (`convex/plannerEngine.ts`)**
  - [ ] 2.6.1 `generateDailyPlan` mutation
    - [ ] 2.6.1.1 Get user's weak topics (call topicEngine)
    - [ ] 2.6.1.2 Pick 2 weakest topics
      - [ ] 2.6.1.2.1 Select a problem from each topic (from a problem bank or placeholder)
      - [ ] 2.6.1.2.2 Set type: "weak"
    - [ ] 2.6.1.3 Pick 1 neglected topic for revision
      - [ ] 2.6.1.3.1 Select a problem from the topic
      - [ ] 2.6.1.3.2 Set type: "revision"
    - [ ] 2.6.1.4 Create dailyPlan document with 3 tasks
    - [ ] 2.6.1.5 Set status to "pending"
  - [ ] 2.6.2 `getTodaysPlan` query
    - [ ] 2.6.2.1 Get current date as "YYYY-MM-DD"
    - [ ] 2.6.2.2 Fetch plan for user + today's date
    - [ ] 2.6.2.3 If no plan exists → return null (UI can trigger generation)
  - [ ] 2.6.3 `markTaskComplete` mutation
    - [ ] 2.6.3.1 Accept planId + taskIndex
    - [ ] 2.6.3.2 Set `tasks[taskIndex].completed = true`
    - [ ] 2.6.3.3 If all tasks completed → set plan status to "completed"
    - [ ] 2.6.3.4 Update topic score for the completed task's topic
  - [ ] 2.6.4 `getWeeklyPlans` query
    - [ ] 2.6.4.1 Fetch plans for the last 7 days
    - [ ] 2.6.4.2 Return with completion stats

- [ ] **2.7 Cron jobs (`convex/crons.ts`)**
  - [ ] 2.7.1 Import `cronJobs` from `convex/server`
  - [ ] 2.7.2 Register daily cron at midnight UTC
    - [ ] 2.7.2.1 Fetch all users
    - [ ] 2.7.2.2 For each user → call `generateDailyPlan`
  - [ ] 2.7.3 Export cron schedule

- [ ] **2.8 Clerk webhook handler (`convex/http.ts`)**
  - [ ] 2.8.1 Create HTTP router
  - [ ] 2.8.2 Handle `POST /clerk-webhook`
    - [ ] 2.8.2.1 Verify Clerk webhook signature (using `svix`)
    - [ ] 2.8.2.2 Handle `user.created` event → create user in Convex
    - [ ] 2.8.2.3 Handle `user.updated` event → update user in Convex
    - [ ] 2.8.2.4 Handle `user.deleted` event → delete user + all related data

---

## 🏠 Phase 3 — Landing Page

- [ ] **3.1 Navigation (`components/landing/Navigation.tsx`)**
  - [ ] 3.1.1 Layout structure
    - [ ] 3.1.1.1 Fixed position, top center
    - [ ] 3.1.1.2 Glassmorphism pill shape (`glass-card` + `rounded-full`)
    - [ ] 3.1.1.3 `z-50` to stay above all content
  - [ ] 3.1.2 Logo
    - [ ] 3.1.2.1 "CodeNexus" text in Orbitron font
    - [ ] 3.1.2.2 Orange gradient on "Code" part
  - [ ] 3.1.3 Navigation links
    - [ ] 3.1.3.1 Home, Features, Dashboard, Leaderboard
    - [ ] 3.1.3.2 Active link indicator (orange underline/dot)
    - [ ] 3.1.3.3 Smooth scroll to section on click
  - [ ] 3.1.4 Auth buttons (Clerk — see 1.7)
  - [ ] 3.1.5 Mobile responsive
    - [ ] 3.1.5.1 Hamburger icon on mobile
    - [ ] 3.1.5.2 Slide-out menu with Framer Motion
    - [ ] 3.1.5.3 Close on link click

- [ ] **3.2 Hero (`components/landing/Hero.tsx`)**
  - [ ] 3.2.1 Main headline
    - [ ] 3.2.1.1 "Your Unified" in white
    - [ ] 3.2.1.2 "Coding Journey" in orange gradient
    - [ ] 3.2.1.3 Framer Motion fade-in + slide-up animation
  - [ ] 3.2.2 Subtitle description text
    - [ ] 3.2.2.1 Secondary color, max-width for readability
    - [ ] 3.2.2.2 Delayed fade-in animation
  - [ ] 3.2.3 CTA buttons
    - [ ] 3.2.3.1 "Get Started" → `/sign-up` (orange `.btn-primary`)
    - [ ] 3.2.3.2 "See Demo" → scroll to dashboard section (`.btn-secondary`)
    - [ ] 3.2.3.3 `whileHover={{ scale: 1.05 }}` + `whileTap={{ scale: 0.95 }}`
  - [ ] 3.2.4 3D profile card
    - [ ] 3.2.4.1 Track mouse position with `useMotionValue`
    - [ ] 3.2.4.2 Smooth with `useSpring` (stiffness: 150, damping: 20)
    - [ ] 3.2.4.3 Map mouse to rotateX/rotateY with `useTransform`
    - [ ] 3.2.4.4 Apply transforms with `motion.div` style
    - [ ] 3.2.4.5 Card content: avatar, username, total solved, streak
    - [ ] 3.2.4.6 Glassmorphism card style with orange border glow
  - [ ] 3.2.5 Platform connection badges
    - [ ] 3.2.5.1 LeetCode (orange), GFG (green), Codeforces (blue), CodeChef (brown)
    - [ ] 3.2.5.2 Spring-physics `rotateZ` reveal: `useSpring` on mount
    - [ ] 3.2.5.3 Staggered delay per badge
  - [ ] 3.2.6 Background decoration
    - [ ] 3.2.6.1 Subtle floating particles or gradient orbs
    - [ ] 3.2.6.2 Low opacity, `animate-float`

- [ ] **3.3 Stats section (`components/landing/StatsMatrix.tsx`)**
  - [ ] 3.3.1 Section heading with orange gradient text
  - [ ] 3.3.2 Animated stat counter cards
    - [ ] 3.3.2.1 useInView trigger for count-up
    - [ ] 3.3.2.2 Cards: "Total Solved", "Current Streak", "Topics Covered", "Platforms"
    - [ ] 3.3.2.3 Staggered card entry animation (`delay: index * 0.1`)
    - [ ] 3.3.2.4 Orange icon per card (lucide-react)
  - [ ] 3.3.3 Difficulty pie chart
    - [ ] 3.3.3.1 Recharts `PieChart` with Easy (green), Medium (yellow), Hard (red)
    - [ ] 3.3.3.2 Custom tooltip
    - [ ] 3.3.3.3 Center label showing total
  - [ ] 3.3.4 Platform breakdown cards
    - [ ] 3.3.4.1 One card per platform
    - [ ] 3.3.4.2 Shows platform logo, solved count, rating
    - [ ] 3.3.4.3 Neon glow on hover
  - [ ] 3.3.5 Weekly/Monthly progress bar chart
    - [ ] 3.3.5.1 Recharts `BarChart`
    - [ ] 3.3.5.2 Toggle between weekly/monthly view
    - [ ] 3.3.5.3 Orange gradient bars
  - [ ] 3.3.6 Streak counter
    - [ ] 3.3.6.1 Flame icon with `streak-flame` animation
    - [ ] 3.3.6.2 Count-up number

- [ ] **3.4 Topic Intelligence (`components/landing/TopicMastery.tsx`)**
  - [ ] 3.4.1 Radar chart
    - [ ] 3.4.1.1 Recharts `RadarChart` with `PolarGrid`, `PolarAngleAxis`
    - [ ] 3.4.1.2 Orange fill with low opacity
    - [ ] 3.4.1.3 Show 8–10 topics on axes
  - [ ] 3.4.2 Topic list
    - [ ] 3.4.2.1 Each topic row: name, progress bar, strength score, status badge
    - [ ] 3.4.2.2 Progress bar fill color based on strength
    - [ ] 3.4.2.3 Status badge: "Strong" (green), "Moderate" (yellow), "Weak" (red), "Neglected" (gray)
  - [ ] 3.4.3 Weak topics highlight
    - [ ] 3.4.3.1 Red border glow on weak topic cards
    - [ ] 3.4.3.2 "Needs practice" label
  - [ ] 3.4.4 Neglected topics highlight
    - [ ] 3.4.4.1 Yellow border glow
    - [ ] 3.4.4.2 "Not practiced in X days" label
  - [ ] 3.4.5 Topic tags as pill badges (`.topic-tag`)

- [ ] **3.5 Practice Planner (`components/landing/PracticeEngine.tsx`)**
  - [ ] 3.5.1 Daily plan display
    - [ ] 3.5.1.1 3 problem cards (2 weak + 1 revision)
    - [ ] 3.5.1.2 Each card: topic tag, problem name, platform, difficulty badge
    - [ ] 3.5.1.3 Type indicator: "🎯 Weakness" or "🔄 Revision"
  - [ ] 3.5.2 Task completion toggle
    - [ ] 3.5.2.1 Checkbox/button to mark done
    - [ ] 3.5.2.2 Strikethrough + opacity on completed
    - [ ] 3.5.2.3 Confetti/check animation on complete
  - [ ] 3.5.3 Weekly overview panel
    - [ ] 3.5.3.1 7-day grid showing completion status
    - [ ] 3.5.3.2 Green = completed, orange = partial, gray = pending
    - [ ] 3.5.3.3 Focus areas summary text
  - [ ] 3.5.4 Smart recommendation badges
    - [ ] 3.5.4.1 "Focus: DP" or "Revise: Trees" style badges

- [ ] **3.6 Contest Analytics (`components/landing/ContestAnalytics.tsx`)**
  - [ ] 3.6.1 Rating progression line chart
    - [ ] 3.6.1.1 Recharts `LineChart` with orange line
    - [ ] 3.6.1.2 Grid background, custom tooltip
    - [ ] 3.6.1.3 Area fill with gradient
  - [ ] 3.6.2 Contest history cards/list
    - [ ] 3.6.2.1 Contest name, date, rank, rating change (+/-)
    - [ ] 3.6.2.2 Green for positive rating change, red for negative
  - [ ] 3.6.3 Rank badge and peak rating display
    - [ ] 3.6.3.1 Current rank badge (color by tier)
    - [ ] 3.6.3.2 Peak rating with star icon

- [ ] **3.7 Leaderboard (`components/landing/Leaderboard.tsx`)**
  - [ ] 3.7.1 Rankings table
    - [ ] 3.7.1.1 Rank #, Avatar, Name, Total Solved, Streak, Score
    - [ ] 3.7.1.2 Top 3 highlighted with gold/silver/bronze glow
  - [ ] 3.7.2 Rank badges
    - [ ] 3.7.2.1 🥇 Gold (#ffd700) for #1
    - [ ] 3.7.2.2 🥈 Silver (#c0c0c0) for #2
    - [ ] 3.7.2.3 🥉 Bronze (#cd7f32) for #3
  - [ ] 3.7.3 Gamification
    - [ ] 3.7.3.1 XP/score calculation display
    - [ ] 3.7.3.2 Level badges

- [ ] **3.8 Footer (`components/landing/Footer.tsx`)**
  - [ ] 3.8.1 Logo + tagline ("Track. Improve. Dominate.")
  - [ ] 3.8.2 Link columns: Product, Resources, Legal
  - [ ] 3.8.3 Social icons: GitHub, Twitter/X, LinkedIn
  - [ ] 3.8.4 Copyright text
  - [ ] 3.8.5 Dark glassmorphism top border

---

## 📊 Phase 4 — Dashboard (Protected Routes)

- [ ] **4.1 Dashboard layout (`app/(dashboard)/layout.tsx`)**
  - [ ] 4.1.1 Sidebar navigation
    - [ ] 4.1.1.1 Links: Overview, Platforms, Topics, Planner, Settings
    - [ ] 4.1.1.2 Active link highlight (orange background)
    - [ ] 4.1.1.3 Icons from lucide-react per link
    - [ ] 4.1.1.4 Collapsible on mobile (hamburger toggle)
    - [ ] 4.1.1.5 Glassmorphism sidebar background
  - [ ] 4.1.2 Top bar
    - [ ] 4.1.2.1 Page title (dynamic based on route)
    - [ ] 4.1.2.2 Search bar (optional, future)
    - [ ] 4.1.2.3 `<UserButton />` from Clerk
    - [ ] 4.1.2.4 Notifications bell (optional, future)

- [ ] **4.2 Dashboard overview (`app/(dashboard)/dashboard/page.tsx`)**
  - [ ] 4.2.1 Welcome banner
    - [ ] 4.2.1.1 Fetch user name from Convex `getUser` query
    - [ ] 4.2.1.2 "Welcome back, {name}!" with greeting
    - [ ] 4.2.1.3 Today's date display
  - [ ] 4.2.2 Quick stats row
    - [ ] 4.2.2.1 Total problems solved (all platforms combined)
    - [ ] 4.2.2.2 Current streak
    - [ ] 4.2.2.3 Weak topics count
    - [ ] 4.2.2.4 Today's plan status
  - [ ] 4.2.3 Today's plan preview
    - [ ] 4.2.3.1 Show 3 tasks from `getTodaysPlan` query
    - [ ] 4.2.3.2 "View Full Plan" link → `/planner`
  - [ ] 4.2.4 Recent activity
    - [ ] 4.2.4.1 Last synced platforms
    - [ ] 4.2.4.2 Recent topic practice

- [ ] **4.3 Platforms page (`app/(dashboard)/platforms/page.tsx`)**
  - [ ] 4.3.1 Platform connection cards (4 cards)
    - [ ] 4.3.1.1 Platform logo + name
    - [ ] 4.3.1.2 Username input field
      - [ ] React Hook Form `register`
      - [ ] Zod validation (min 1 char, max 50 chars, alphanumeric)
    - [ ] 4.3.1.3 "Save" button → calls Convex `savePlatformUsername`
    - [ ] 4.3.1.4 Loading spinner on save
    - [ ] 4.3.1.5 Success toast on save
  - [ ] 4.3.2 Connected platform stats
    - [ ] 4.3.2.1 Total solved, difficulty breakdown
    - [ ] 4.3.2.2 Rating (for Codeforces, CodeChef)
    - [ ] 4.3.2.3 Streak
  - [ ] 4.3.3 Sync button
    - [ ] 4.3.3.1 "Sync Now" → calls Convex `syncPlatformData` action
    - [ ] 4.3.3.2 Loading state with spinner
    - [ ] 4.3.3.3 "Last synced: X minutes ago" label
  - [ ] 4.3.4 Disconnect platform button
    - [ ] 4.3.4.1 Confirmation dialog
    - [ ] 4.3.4.2 Calls `removePlatformProfile`

- [ ] **4.4 Topics page (`app/(dashboard)/topics/page.tsx`)**
  - [ ] 4.4.1 Full radar chart (larger than landing preview)
    - [ ] 4.4.1.1 Interactive — click topic to drill down
  - [ ] 4.4.2 Topic table
    - [ ] 4.4.2.1 Columns: Topic, Solved Count, Last Practiced, Strength Score, Status
    - [ ] 4.4.2.2 Sortable by any column
    - [ ] 4.4.2.3 Color-coded status badges
  - [ ] 4.4.3 Strength formula display
    - [ ] 4.4.3.1 Show formula: `solved × 10 × recency`
    - [ ] 4.4.3.2 Breakdown per topic when hovered
  - [ ] 4.4.4 Filter by platform
    - [ ] 4.4.4.1 Dropdown: All, LeetCode, GFG, Codeforces, CodeChef
    - [ ] 4.4.4.2 Updates table and chart in real-time

- [ ] **4.5 Planner page (`app/(dashboard)/planner/page.tsx`)**
  - [ ] 4.5.1 Today's plan
    - [ ] 4.5.1.1 3 problem cards with details
    - [ ] 4.5.1.2 "Mark Complete" button per task
    - [ ] 4.5.1.3 Progress bar (0/3 → 3/3)
    - [ ] 4.5.1.4 "Generate New Plan" if no plan for today
  - [ ] 4.5.2 Weekly calendar view
    - [ ] 4.5.2.1 7-day row with completion indicators
    - [ ] 4.5.2.2 Click day to see that day's plan
  - [ ] 4.5.3 Revision queue
    - [ ] 4.5.3.1 List of topics due for revision
    - [ ] 4.5.3.2 Days since last practice
    - [ ] 4.5.3.3 "Practice Now" link
  - [ ] 4.5.4 Statistics
    - [ ] 4.5.4.1 Tasks completed this week / this month
    - [ ] 4.5.4.2 Completion rate percentage

---

## 🌐 Phase 5 — Real Platform API Integrations

- [ ] **5.1 LeetCode integration**
  - [ ] 5.1.1 Research LeetCode GraphQL endpoint
    - [ ] 5.1.1.1 Endpoint: `https://leetcode.com/graphql`
    - [ ] 5.1.1.2 Query: `matchedUser` for profile stats
    - [ ] 5.1.1.3 Query: `userContestRanking` for contest data
  - [ ] 5.1.2 Create Convex HTTP action (`convex/integrations/leetcode.ts`)
    - [ ] 5.1.2.1 `fetchLeetCodeStats(username)` → GraphQL query
    - [ ] 5.1.2.2 Parse response: totalSolved, easySolved, mediumSolved, hardSolved
    - [ ] 5.1.2.3 Parse streak from submission calendar
  - [ ] 5.1.3 Update `syncPlatformData` action for LeetCode
  - [ ] 5.1.4 Handle errors (user not found, rate limiting)

- [ ] **5.2 Codeforces integration**
  - [ ] 5.2.1 Use official API
    - [ ] 5.2.1.1 `https://codeforces.com/api/user.info?handles={handle}`
    - [ ] 5.2.1.2 `https://codeforces.com/api/user.rating?handle={handle}`
    - [ ] 5.2.1.3 `https://codeforces.com/api/user.status?handle={handle}` for solved count
  - [ ] 5.2.2 Create Convex HTTP action (`convex/integrations/codeforces.ts`)
    - [ ] 5.2.2.1 `fetchCodeforcesStats(handle)`
    - [ ] 5.2.2.2 Parse: rating, rank, maxRating, solved count
    - [ ] 5.2.2.3 Parse contest history
  - [ ] 5.2.3 Update `syncPlatformData` for Codeforces
  - [ ] 5.2.4 Handle errors

- [ ] **5.3 GeeksForGeeks integration**
  - [ ] 5.3.1 Research GFG profile data access
    - [ ] 5.3.1.1 Check for public API
    - [ ] 5.3.1.2 If no API → need scraper (external serverless function)
  - [ ] 5.3.2 Implement data fetching
    - [ ] 5.3.2.1 If API available → Convex HTTP action
    - [ ] 5.3.2.2 If scraper needed → external Vercel serverless function
      - [ ] Create `api/scrape/gfg/route.ts` in Next.js
      - [ ] Use `cheerio` for HTML parsing
      - [ ] Return JSON to Convex action
  - [ ] 5.3.3 Parse: total solved, difficulty breakdown
  - [ ] 5.3.4 Handle errors

- [ ] **5.4 CodeChef integration**
  - [ ] 5.4.1 Research CodeChef API
    - [ ] 5.4.1.1 Check for public profile API
    - [ ] 5.4.1.2 Check for contest history API
  - [ ] 5.4.2 Implement data fetching
  - [ ] 5.4.3 Parse: rating, stars, solved count, contest history
  - [ ] 5.4.4 Handle errors

---

## 🚀 Phase 6 — Deployment

- [ ] **6.1 GitHub repository**
  - [ ] 6.1.1 Initialize git: `git init`
  - [ ] 6.1.2 Create `.gitignore` (include `.env.local`, `node_modules`, `.next`, `convex/_generated`)
  - [ ] 6.1.3 Create GitHub repo "CodeTrack"
  - [ ] 6.1.4 Push code to GitHub

- [ ] **6.2 Vercel deployment (Frontend)**
  - [ ] 6.2.1 Connect GitHub repo to Vercel
  - [ ] 6.2.2 Set build command: `npm run build`
  - [ ] 6.2.3 Add environment variables in Vercel dashboard
    - [ ] 6.2.3.1 `NEXT_PUBLIC_CONVEX_URL`
    - [ ] 6.2.3.2 `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
    - [ ] 6.2.3.3 `CLERK_SECRET_KEY`
    - [ ] 6.2.3.4 All `NEXT_PUBLIC_CLERK_*_URL` vars
  - [ ] 6.2.4 Deploy and verify

- [ ] **6.3 Convex production deployment**
  - [ ] 6.3.1 Run `npx convex deploy` (deploys backend to production)
  - [ ] 6.3.2 Copy production `CONVEX_DEPLOYMENT` URL
  - [ ] 6.3.3 Update Vercel env vars with production Convex URL

- [ ] **6.4 Clerk production setup**
  - [ ] 6.4.1 Switch Clerk app from Development → Production mode
  - [ ] 6.4.2 Update redirect URLs to use Vercel domain (e.g., `codetrack.vercel.app`)
  - [ ] 6.4.3 Copy production API keys
  - [ ] 6.4.4 Update Vercel env vars with production Clerk keys

- [ ] **6.5 Post-deployment checks**
  - [ ] 6.5.1 Landing page loads correctly
  - [ ] 6.5.2 Sign-up/sign-in works
  - [ ] 6.5.3 Dashboard loads with user data
  - [ ] 6.5.4 Platform sync works
  - [ ] 6.5.5 No console errors

---

## 🎨 Phase 7 — Polish & Extras

- [ ] **7.1 Responsive design**
  - [ ] 7.1.1 Test on mobile (375px)
    - [ ] 7.1.1.1 Navigation collapses to hamburger
    - [ ] 7.1.1.2 Cards stack vertically
    - [ ] 7.1.1.3 Charts resize properly
    - [ ] 7.1.1.4 No horizontal scroll
  - [ ] 7.1.2 Test on tablet (768px)
    - [ ] 7.1.2.1 2-column layout where appropriate
    - [ ] 7.1.2.2 Sidebar overlays on dashboard
  - [ ] 7.1.3 Test on desktop (1280px+)
    - [ ] 7.1.3.1 Full layout with sidebar
    - [ ] 7.1.3.2 Charts at full size

- [ ] **7.2 Accessibility**
  - [ ] 7.2.1 `aria-label` on all buttons and interactive elements
  - [ ] 7.2.2 Keyboard navigation (Tab / Enter / Escape)
  - [ ] 7.2.3 Color contrast meets WCAG AA
  - [ ] 7.2.4 Screen reader friendly chart descriptions

- [ ] **7.3 SEO**
  - [ ] 7.3.1 `metadata` export on all pages
    - [ ] 7.3.1.1 Title: "CodeTrack — Unified Coding Progress Dashboard"
    - [ ] 7.3.1.2 Description: compelling summary
    - [ ] 7.3.1.3 OG image for social sharing
  - [ ] 7.3.2 `robots.txt`
  - [ ] 7.3.3 `sitemap.xml`
  - [ ] 7.3.4 Semantic HTML (`<main>`, `<section>`, `<nav>`, etc.)

- [ ] **7.4 Error handling**
  - [ ] 7.4.1 `app/error.tsx` — global error boundary
    - [ ] 7.4.1.1 Dark themed error page
    - [ ] 7.4.1.2 "Try Again" button
    - [ ] 7.4.1.3 Error message display
  - [ ] 7.4.2 `app/not-found.tsx` — custom 404
    - [ ] 7.4.2.1 Dark themed with CodeTrack branding
    - [ ] 7.4.2.2 "Go Home" button
  - [ ] 7.4.3 Loading states
    - [ ] 7.4.3.1 Skeleton loaders for dashboard cards
    - [ ] 7.4.3.2 Spinner for data sync
    - [ ] 7.4.3.3 `app/loading.tsx` global loading
  - [ ] 7.4.4 API error handling
    - [ ] 7.4.4.1 Toast notifications for errors
    - [ ] 7.4.4.2 Retry logic for failed syncs
    - [ ] 7.4.4.3 Graceful fallback when Convex is unreachable

---

> **Start here →** Phase 0 (scaffold) → Phase 1 (Clerk auth) → Phase 2 (Convex backend) → then build UI in Phase 3 & 4.
