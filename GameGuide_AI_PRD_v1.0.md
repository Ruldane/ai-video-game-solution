# GAMEGUIDE AI — Product Requirements Document

**AI-Powered Gaming Assistant with Dynamic Theming**

| | |
|---|---|
| **Version** | 1.0 |
| **Date** | February 2026 |
| **Status** | Draft |
| **Tech Stack** | Next.js 16 · Z AI API · Vercel · Playwright |

---

## 1. Executive Summary

GameGuide AI is a next-generation, AI-powered gaming assistant web application built with Next.js 16 and deployed on Vercel. The platform provides gamers with an intelligent chatbot that delivers real-time game tips, character builds, walkthroughs, and solutions for when players are stuck — across any video game and in any language.

The defining feature of GameGuide AI is its fully dynamic, immersive theming system: when a player selects or mentions a game, the entire website visually transforms to match that game's aesthetic, including colors, typography, background imagery, particle effects, and animations. This creates a magical, game-specific experience that goes far beyond a simple chatbot interface.

The AI backbone leverages Z AI (Anthropic-compatible API) for intelligent conversation, combined with a custom RAG (Retrieval-Augmented Generation) pipeline using free web search tools (Serper.dev, Tavily, and Cheerio-based wiki scraping) to provide accurate, up-to-date game information without additional API costs beyond the AI provider.

---

## 2. Product Vision

### 2.1 Problem Statement

Gamers frequently need help with specific in-game challenges — whether it's finding the optimal character build, solving a puzzle, or understanding complex game mechanics. Current solutions involve searching through fragmented wikis, watching long YouTube videos, or reading through outdated forum posts. There is no unified, intelligent, and visually immersive platform that provides instant, contextualized help across all games.

### 2.2 Solution

GameGuide AI solves this by providing a single, AI-powered conversational interface that understands the player's context, retrieves up-to-date information from game wikis and guides, and delivers actionable advice in the player's preferred language. The dynamic theming makes every interaction feel native to the game being discussed, creating an emotional connection and immersive experience.

### 2.3 Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Monthly Active Users (MAU) | 10,000 within 6 months | Vercel Analytics |
| Average Session Duration | > 5 minutes | Vercel Analytics |
| Chat Satisfaction Score | > 4.2 / 5.0 | In-app feedback widget |
| Response Accuracy | > 85% helpful responses | User thumbs up/down |
| Page Load Time (LCP) | < 2.5 seconds | Lighthouse / Web Vitals |
| Bounce Rate | < 40% | Vercel Analytics |

---

## 3. Target Audience

### 3.1 Primary Personas

**Persona 1 — The Casual Gamer:** Plays 5–10 hours per week across 2–3 games. Gets stuck on bosses or puzzles and wants quick, spoiler-free hints. Prefers a visually appealing interface and doesn't want to dig through wikis. Likely speaks English but may prefer another language.

**Persona 2 — The Build Optimizer:** Plays RPGs, MOBAs, or looter shooters competitively. Wants optimal builds, tier lists, and meta analysis. Expects detailed, data-driven answers and patch-aware recommendations. Plays in English or their native language.

**Persona 3 — The Completionist:** Wants to 100% every game. Needs detailed walkthroughs, collectible locations, achievement guides, and secret area maps. Demands comprehensive and accurate information.

**Persona 4 — The International Gamer:** Non-English speaker who struggles to find quality game guides in their language. Wants to interact in their native language (French, Spanish, Japanese, Portuguese, German, etc.) and receive responses in that same language.

---

## 4. Feature Specifications

### 4.1 Dynamic Game Theming Engine

This is the signature feature of GameGuide AI. When a user selects or mentions a game, the entire website transforms visually to match that game's aesthetic. This is not a simple color swap — it is a complete visual overhaul.

#### 4.1.1 Theme Components

| Component | Description | Implementation |
|-----------|-------------|----------------|
| Color Palette | Primary, secondary, accent, background, text colors derived from the game's visual identity | CSS custom properties on `:root`, dynamically injected |
| Typography | Game-appropriate fonts loaded from Google Fonts or self-hosted. E.g., runic for Skyrim, pixel for retro games, sleek sans-serif for sci-fi | `next/font` with dynamic font loading, CSS variable `--font-game` |
| Background | Fullscreen ambient background with parallax layers, blurred key art, or procedural patterns matching the game | CSS background with layered gradients, optional canvas element |
| Particle System | Floating particles matching the game atmosphere: snow for Skyrim, embers for Dark Souls, sparkles for Zelda, digital rain for cyberpunk games | Canvas-based particle engine with `requestAnimationFrame` |
| UI Chrome | Borders, buttons, input fields, scrollbars, and card styles adapted to the game's UI language | Tailwind utility classes + CSS custom properties |
| Sound (Optional) | Subtle ambient sound that plays on user opt-in: forest ambiance, spaceship hum, dungeon echoes | Web Audio API with user consent, volume control |
| Transition Animation | When switching themes, a magical transition effect plays: dissolve, portal warp, glitch, or fade-through-black | Framer Motion layout animations + CSS transitions |

#### 4.1.2 Theme Database Schema

Each game theme is stored as a JSON configuration object in the codebase under `/src/themes/`. The schema includes the following fields:

- `id` — unique slug (e.g., `dark-souls-3`)
- `gameName` — display name
- `colors` — object with `primary`, `secondary`, `accent`, `background`, `surface`, `text`, `textMuted`, `border`, `chatBubbleUser`, `chatBubbleAI`
- `fonts` — `heading` and `body` font family names
- `particles` — `type` (embers / snow / sparkles / rain / none), `color`, `count`, `speed`, `size`
- `background` — `type` (gradient / image / video), `value` (CSS gradient or URL), `overlayOpacity`
- `ui` — `borderRadius`, `buttonStyle`, `inputStyle`, `cardStyle`, `glowColor`
- `transitions` — `type` (dissolve / portal / glitch / fade), `duration` (ms)
- `metadata` — `genre`, `tags` array, `wikiUrl` for scraping

#### 4.1.3 Pre-built Themes (Launch)

| Game | Visual Style | Particles | Accent Color |
|------|-------------|-----------|--------------|
| Dark Souls / Elden Ring | Dark gothic, fire motifs, medieval UI | Embers, ash | `#E94560` (crimson) |
| The Legend of Zelda | Lush greens, golden accents, fantasy UI | Sparkles, leaves | `#4CAF50` (emerald) |
| Cyberpunk 2077 | Neon pink/cyan on dark, glitch effects | Digital rain | `#00FFFF` (cyan) |
| Minecraft | Pixel art style, blocky UI, earthy tones | Floating blocks | `#7CB342` (grass green) |
| Hollow Knight | Hand-drawn, dark cavern blues, ethereal | Glowing spores | `#5C6BC0` (indigo) |
| Stardew Valley | Warm pixel art, pastoral, cozy | Fireflies | `#FF9800` (amber) |
| God of War | Norse runes, crimson and gold, stone textures | Snow, embers | `#B71C1C` (blood red) |
| Final Fantasy XIV | Crystal theme, blue/purple magical aura | Crystal shards | `#7C4DFF` (violet) |
| Fortnite | Bright, energetic, cartoonish pop | Stars, confetti | `#2196F3` (blue) |
| Skyrim | Nordic, cold, parchment textures | Snow | `#90A4AE` (frost gray) |
| RimWorld | Sci-fi utilitarian, muted earth tones | Dust, sparks | `#8D6E63` (colony brown) |
| Hades | Greek mythology, warm reds, underworld glow | Fire wisps | `#FF5722` (inferno) |
| Default / Unknown | Magical purple/indigo gradient, cosmic feel | Stardust | `#6C3CE1` (brand purple) |

#### 4.1.4 Dynamic Theme Detection

The system automatically detects which game the user is discussing through three methods:

1. **Explicit game selection** — via a searchable dropdown / command palette (`Cmd+K` style) in the header
2. **AI-detected game context** — the AI model identifies the game from the user's message and returns a `game_slug` in its structured response
3. **URL-based routing** — visiting `/g/dark-souls-3` or `/g/zelda-totk` pre-loads the corresponding theme

When a game is detected, the theme transition triggers automatically with a smooth animation.

---

### 4.2 AI Chatbot

#### 4.2.1 Conversation Modes

The chatbot supports three distinct interaction modes that the user can select via toggle buttons above the chat input or that the AI auto-detects from context:

| Mode | Icon | Description | Behavior |
|------|------|-------------|----------|
| Tips & Advice | 💡 | General gameplay tips, strategies, mechanics explanations | Conversational, proactive suggestions, spoiler-free by default |
| Build Optimizer | 🛠️ | Character builds, loadouts, skill trees, gear recommendations | Structured output with stat breakdowns, tier ratings, pros/cons |
| Walkthrough / Unstuck | 🗺️ | Step-by-step solutions for puzzles, boss strategies, quest guides | Progressive hints (hint 1 → hint 2 → full solution), spoiler warnings |

#### 4.2.2 Chat Features

- **Streaming responses** — token-by-token display using Server-Sent Events (SSE) for a real-time feel
- **Markdown rendering** — AI responses support bold, italic, code blocks, tables, and lists via `react-markdown`
- **Message history** — persisted in `localStorage` (per game context) so users can return to previous conversations
- **Spoiler protection** — the AI wraps potential spoilers in collapsible tags that the user must click to reveal
- **Copy to clipboard** — button on each AI message
- **Thumbs up / thumbs down** — feedback mechanism on each AI response
- **Retry button** — regenerate the last AI response
- **Chat export** — save conversation as a text or markdown file

#### 4.2.3 AI Configuration

The AI integration uses the Z AI API with Anthropic-compatible endpoints. The system prompt is dynamically constructed based on the selected game and mode:

- **Base system prompt** — instructs the AI to act as an expert gaming assistant, respond in the user's language, and follow mode-specific guidelines
- **Game-specific context block** — injected with the game name, genre, key mechanics, and any RAG-retrieved content
- **Mode-specific instructions:**
  - **Tips mode** — conversational, avoids spoilers
  - **Build mode** — outputs structured data with stats
  - **Walkthrough mode** — uses progressive disclosure

#### 4.2.4 Multilingual Support

The AI automatically detects the language of the user's input and responds in the same language. The UI chrome (buttons, labels, placeholders) defaults to English but the chat interaction itself is fully multilingual. The system prompt includes an instruction: *"Always respond in the same language the user writes in. If the user writes in French, respond entirely in French. If they switch languages mid-conversation, follow their lead."*

No translation API is required — the AI model handles this natively.

---

### 4.3 RAG Pipeline (Web Search Integration)

To provide accurate and up-to-date game information without relying solely on the AI's training data, the system implements a Retrieval-Augmented Generation pipeline entirely within Next.js API routes, running as serverless functions on Vercel.

#### 4.3.1 Search Flow

1. The user sends a message
2. The API route extracts the game context and key search terms from the user's query
3. A web search is executed via Serper.dev (free tier: 2,500 queries/month) to find relevant results
4. The top 3–5 results are fetched and their content is extracted and cleaned using Cheerio (HTML parser)
5. For known game wikis (Fandom, official wikis), a targeted scrape is performed to extract structured content (item stats, quest steps, build data)
6. The cleaned content is truncated to fit within the AI context window (~2,000 tokens of context)
7. The context is injected into the AI prompt as a reference block
8. The AI generates a response grounded in both its training data and the retrieved context

#### 4.3.2 Search Providers

| Provider | Free Tier | Use Case | Integration |
|----------|-----------|----------|-------------|
| Serper.dev | 2,500 req/month | Primary web search for game queries | REST API via `fetch()` in route handler |
| Tavily | 1,000 req/month | Backup search, returns pre-cleaned content | REST API via `fetch()` in route handler |
| Cheerio (scraping) | Unlimited | Targeted wiki page scraping (Fandom, etc.) | npm package, runs in serverless function |

#### 4.3.3 Caching Strategy

To minimize API usage and improve response times, the system implements a multi-layer caching strategy:

1. **In-memory LRU cache** within the serverless function for hot queries during the same invocation cycle
2. **Vercel KV** (Redis-based, free tier available) for cross-request caching with a TTL of 24 hours for wiki content and 1 hour for search results
3. **Static game data** (theme configs, popular build templates) is bundled at build time and served from the edge

---

### 4.4 Animations & Visual Effects

Animations are a core part of the "magical" experience. Every interaction should feel polished and delightful. The animation system is built primarily with Framer Motion (for React component animations) and CSS animations/transitions (for theme-level effects), with a canvas-based particle system for ambient effects.

#### 4.4.1 Animation Inventory

| Animation | Trigger | Technology | Description |
|-----------|---------|------------|-------------|
| Theme Transition | Game change | Framer Motion + CSS | Full-page dissolve/morph effect with 800ms duration. Old theme fades out, particles disperse, new theme fades in with new particles spawning |
| Chat Message Appear | New message | Framer Motion | Messages slide up from bottom with opacity fade-in, staggered 50ms delay between consecutive messages |
| Typing Indicator | AI processing | CSS keyframes | Three bouncing dots with game-themed colors, pulsing glow effect matching the current theme accent |
| Particle System | Always active | Canvas 2D API | 60fps particle engine rendering theme-specific particles (snow, embers, sparkles, rain, spores). Particles respond to mouse movement with subtle repulsion |
| Button Hover | Mouse hover | CSS transitions | `scale(1.05)` with box-shadow glow in theme accent color. 200ms ease-out transition |
| Input Focus | Focus event | CSS transitions | Border color transition to accent, subtle glow shadow, 150ms ease |
| Spoiler Reveal | Click | Framer Motion | Blur-to-clear animation with height expansion. Content fades in over 300ms |
| Mode Switch | Tab change | Framer Motion | Active tab indicator slides with spring physics. Content cross-fades with 200ms duration |
| Game Selector Open | Cmd+K / click | Framer Motion | Modal scales up from 0.95 with backdrop blur. Results list staggers in with 30ms delay per item |
| Scroll Reveal | Scroll position | Intersection Observer | Landing page sections fade up as they enter viewport. 600ms duration with 100ms stagger between elements |
| Logo Pulse | Idle | CSS keyframes | Subtle glow pulse on the logo every 3 seconds, using the current theme's accent color |
| Error Shake | Error state | CSS keyframes | Input field shakes horizontally (5px, 3 cycles) when submission fails |
| Success Sparkle | Feedback sent | Canvas | Brief burst of sparkle particles from the feedback button location |
| Loading Skeleton | Data loading | CSS keyframes | Shimmer effect on placeholder blocks, gradient moves left-to-right, theme-colored |

#### 4.4.2 Performance Constraints

- Particle system capped at 100 particles on mobile and 200 on desktop
- All animations use `transform` and `opacity` only to stay on the GPU compositor layer and avoid layout thrashing
- Particle canvas rendered at device pixel ratio with a maximum of 2x to prevent performance issues on high-DPI displays
- Users with `prefers-reduced-motion` enabled see no particle effects and simplified transitions (instant opacity changes)
- Total animation JavaScript budget under 15 KB gzipped

---

### 4.5 Landing Page

The landing page serves as both the entry point and a showcase of the dynamic theming:

- **Hero section** — animated gradient background using the default cosmic purple theme, floating tagline with typewriter animation, prominent CTA button
- **Game carousel** — popular games as cards that, on hover, preview the game's theme by shifting the section's colors and particles
- **Features section** — highlights the three chat modes with animated icons
- **Live demo section** — embedded mini-chat with a pre-loaded conversation
- **Footer** — links, branding, and subtle particle effect

---

### 4.6 Game Library & Search

The game selector is accessible via a command palette (`Cmd+K` on desktop, search icon on mobile):

- Fuzzy search across the game database
- Recently played games pinned at the top
- Genre-based filtering (RPG, FPS, Platformer, Strategy, etc.)
- Trending games section based on community activity
- Custom game entry for games not in the database (uses default theme with AI-detected context)

The game database is stored as a static JSON file at build time, with the ability to add new games via a simple configuration PR.

---

### 4.7 User Preferences

Users can customize their experience through a settings panel accessible from the header:

- **Theme intensity** — how dramatic the visual transformation is (subtle → full)
- **Particle density** — none, low, medium, high
- **Spoiler protection** — on/off (on by default)
- **Preferred language for UI** — English default, with community translations
- **Chat history retention** — keep/clear
- **Sound effects** — off by default
- **Reduced motion** — auto-detects system preference

Preferences are stored in `localStorage` and applied immediately without page reload.

---

## 5. User Stories

The following user stories are organized by epic and prioritized using MoSCoW (Must, Should, Could, Won't for v1).

### 5.1 Epic: Game Theming

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-101 | As a player, I want to select a game from a search palette so that the entire site transforms to match that game's visual identity | Must | 1) Cmd+K opens palette 2) Fuzzy search filters games 3) Selecting a game triggers theme transition within 800ms 4) All UI elements reflect new theme |
| US-102 | As a player, I want to see ambient particle effects matching my game so that the experience feels immersive | Must | 1) Particles render on canvas layer 2) Particles match theme config 3) Particles respect reduced-motion preference 4) Performance stays above 55fps |
| US-103 | As a player, I want a smooth animated transition when switching games so that the experience feels magical | Must | 1) Transition animation plays for 800ms 2) Old theme fades out, new theme fades in 3) No layout shift during transition 4) Works on mobile |
| US-104 | As a player, I want the AI to auto-detect the game I'm asking about and switch the theme accordingly | Should | 1) AI returns game_slug in response metadata 2) Theme switches if game_slug differs from current 3) User can override auto-detection |
| US-105 | As a player, I want to adjust theme intensity so I can have a subtler or more dramatic visual experience | Could | 1) Settings panel has intensity slider 2) Low = muted colors, no particles 3) High = full colors, max particles 4) Preference persists |

### 5.2 Epic: AI Chat

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-201 | As a player, I want to ask the chatbot for tips about my current game so that I can improve my gameplay | Must | 1) Message sends on Enter or button click 2) AI responds with relevant tips 3) Response streams token-by-token 4) Response renders markdown |
| US-202 | As a player, I want to request a character build so that I get optimized loadout recommendations | Must | 1) Build mode toggle is available 2) AI responds with structured build data 3) Stats, pros/cons are formatted clearly 4) AI considers current game meta |
| US-203 | As a player stuck on a section, I want progressive hints so I can try solving it myself before getting the full answer | Must | 1) Walkthrough mode gives hint first 2) User can request next hint 3) Full solution available after hints 4) Spoiler content is wrapped |
| US-204 | As a French-speaking player, I want to write in French and receive answers in French | Must | 1) AI detects input language 2) Response is in same language 3) Game terms remain in original language 4) No translation API needed |
| US-205 | As a player, I want to rate AI responses so I can provide feedback on quality | Should | 1) Thumbs up/down on each message 2) Feedback stored for analytics 3) Visual confirmation on click 4) Sparkle animation on thumbs up |
| US-206 | As a player, I want to retry a response if it was unhelpful so I can get a better answer | Should | 1) Retry button on last AI message 2) New response replaces old one 3) Streaming works on retry |
| US-207 | As a player, I want my chat history saved so I can return to previous conversations | Should | 1) History persisted in localStorage 2) Separate history per game 3) User can clear history 4) History loads on page revisit |

### 5.3 Epic: Search & RAG

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-301 | As a player, I want the AI to use up-to-date information from game wikis so that its answers reflect the latest patches | Must | 1) RAG pipeline fetches wiki content 2) Context injected into AI prompt 3) AI cites sources when relevant 4) Cached for 24h |
| US-302 | As a player asking about a recent game update, I want accurate info about the latest changes | Must | 1) Serper.dev search includes recent results 2) Content extracted and cleaned 3) AI acknowledges if info might be outdated |
| US-303 | As a player, I want fast responses even when web search is involved | Should | 1) Cached results served instantly 2) Fresh search completes within Vercel timeout 3) AI starts streaming before search completes if possible |

### 5.4 Epic: Landing Page & Navigation

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-401 | As a new visitor, I want to see an impressive landing page that demonstrates the product's capabilities | Must | 1) Hero section renders with animation 2) Game carousel is interactive 3) CTA navigates to chat 4) Responsive layout at 375px, 768px, 1440px |
| US-402 | As a visitor, I want the page to load quickly so I don't leave before it renders | Must | 1) LCP < 2.5s 2) FID < 100ms 3) CLS < 0.1 4) Lighthouse score > 90 |
| US-403 | As a mobile user, I want the full experience adapted to my screen size | Must | 1) Responsive layout 2) Touch-friendly buttons 3) Reduced particle count 4) Swipe gestures for carousel |

### 5.5 Epic: Animations & Polish

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-501 | As a player, I want smooth animations throughout the interface so the experience feels premium | Must | 1) All animations in inventory are implemented 2) No jank or frame drops 3) Reduced motion respected |
| US-502 | As a player with motion sensitivity, I want to disable animations so I can use the app comfortably | Must | 1) `prefers-reduced-motion` auto-detected 2) Manual toggle in settings 3) All animations disabled gracefully |

### 5.6 Epic: Settings & Preferences

| ID | Story | Priority | Acceptance Criteria |
|----|-------|----------|-------------------|
| US-601 | As a player, I want to customize particle density so I can balance aesthetics with performance | Should | 1) Settings panel accessible from header 2) Four density options 3) Changes apply immediately 4) Preference persists |
| US-602 | As a player, I want to toggle spoiler protection so I can control how much information is revealed upfront | Should | 1) Toggle in settings 2) When on, spoilers are blurred 3) When off, all content shows immediately |

---

## 6. Technical Architecture

### 6.1 Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 16 (App Router) | Server components, streaming, API routes, edge runtime support |
| Language | TypeScript 5.x | Type safety for theme configs, API contracts, and component props |
| Styling | Tailwind CSS 4 + CSS Custom Properties | Utility-first with dynamic theming via CSS variables |
| Animation | Framer Motion 12 + CSS Animations | Declarative React animations with spring physics |
| Particle Engine | Custom Canvas 2D | Lightweight, game-themed ambient effects |
| AI Provider | Z AI (Anthropic-compatible) | Cost-effective, high-quality responses, streaming support |
| Web Search | Serper.dev + Tavily (backup) | Free tier web search for RAG pipeline |
| HTML Parsing | Cheerio | Server-side HTML parsing for wiki scraping |
| Caching | Vercel KV (Redis) | Cross-request caching for search results and wiki content |
| Deployment | Vercel (Hobby/Pro) | Seamless Next.js deployment, edge network, analytics |
| Testing | Playwright + Vitest | E2E browser testing and unit testing |
| Markdown | react-markdown + remark-gfm | Rich text rendering in chat messages |
| State Management | React Context + useReducer | Lightweight, no external dependency for theme and chat state |
| Icons | Lucide React | Consistent, tree-shakeable icon library |

### 6.2 Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── api/
│   │   ├── chat/route.ts
│   │   ├── search/route.ts
│   │   ├── feedback/route.ts
│   │   └── games/route.ts
│   └── g/[slug]/
│       └── page.tsx
├── components/
│   ├── chat/
│   │   ├── ChatWindow.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── ChatInput.tsx
│   │   ├── TypingIndicator.tsx
│   │   ├── SpoilerBlock.tsx
│   │   └── FeedbackButtons.tsx
│   ├── theme/
│   │   ├── ThemeProvider.tsx
│   │   ├── ParticleCanvas.tsx
│   │   ├── ThemeTransition.tsx
│   │   └── GameSelector.tsx
│   ├── landing/
│   │   ├── Hero.tsx
│   │   ├── GameCarousel.tsx
│   │   ├── FeatureCards.tsx
│   │   └── LiveDemo.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Skeleton.tsx
│   │   └── Badge.tsx
│   └── settings/
│       ├── SettingsPanel.tsx
│       └── PreferenceToggles.tsx
├── themes/
│   ├── dark-souls.json
│   ├── zelda.json
│   ├── cyberpunk-2077.json
│   ├── ...
│   └── index.ts
├── lib/
│   ├── ai.ts
│   ├── search.ts
│   ├── scraper.ts
│   ├── cache.ts
│   └── utils.ts
├── hooks/
│   ├── useTheme.ts
│   ├── useChat.ts
│   ├── useParticles.ts
│   ├── useGameDetection.ts
│   └── useMediaQuery.ts
└── types/
    ├── theme.ts
    ├── chat.ts
    ├── game.ts
    ├── search.ts
    └── ai.ts

tests/
├── e2e/
│   ├── theme.spec.ts
│   ├── chat.spec.ts
│   ├── selector.spec.ts
│   ├── landing.spec.ts
│   ├── animations.spec.ts
│   ├── a11y.spec.ts
│   ├── rag.spec.ts
│   ├── mobile.spec.ts
│   ├── settings.spec.ts
│   └── perf.spec.ts
└── unit/
    └── ...

public/
├── fonts/
├── images/
└── fallback/
```

### 6.3 API Routes

| Route | Method | Description | Rate Limit |
|-------|--------|-------------|------------|
| `/api/chat` | POST | Main chat endpoint. Accepts message, game context, mode. Returns SSE stream. | 20 req/min per IP |
| `/api/search` | POST | RAG search endpoint. Accepts query, game slug. Returns cleaned search results. | 10 req/min per IP |
| `/api/feedback` | POST | Stores user feedback (thumbs up/down) for analytics. | 60 req/min per IP |
| `/api/games` | GET | Returns the game database for the selector. Cached at edge. | No limit (static) |

### 6.4 AI Prompt Architecture

The system prompt is composed dynamically from four layers:

**Layer 1 — Base System Prompt:** Defines the AI's role as GameGuide AI, an expert gaming assistant.

**Layer 2 — Game Context Block:** Contains the game name, genre, key mechanics, and recent news/patches retrieved from the RAG pipeline.

**Layer 3 — Mode-Specific Instructions:**
- Tips mode → conversational, spoiler-free
- Build mode → structured output with stat tables and tier ratings
- Walkthrough mode → progressive disclosure with explicit spoiler wrapping

**Layer 4 — RAG Context:** Retrieved and cleaned web content, clearly marked as reference material for the AI to draw from but not quote verbatim.

### 6.5 Vercel Deployment Configuration

- **Framework preset:** Next.js
- **Build command:** `next build`
- **Node.js runtime:** 20.x
- **Environment variables:** `Z_AI_API_KEY`, `SERPER_API_KEY`, `TAVILY_API_KEY` (backup), `KV_REST_API_URL`, `KV_REST_API_TOKEN`
- **Serverless function region:** `cdg1` (Paris)
- **Function timeout:** 10s (Hobby) / 60s (Pro)
- **Caching headers:** configured to leverage the Vercel edge network for static assets and game theme configurations

---

## 7. Testing Strategy (Playwright)

The testing strategy combines Playwright for end-to-end browser testing with Vitest for unit and integration testing. Playwright is the primary testing framework for verifying user-facing features, animations, and cross-browser compatibility.

### 7.1 Playwright Test Suites

| Suite | File | Scope | Key Tests |
|-------|------|-------|-----------|
| Theme Switching | `theme.spec.ts` | Dynamic theming engine | 1) Verify CSS variables update on game selection 2) Verify particle canvas renders correct type 3) Verify transition animation plays 4) Verify theme persists on page reload 5) Screenshot comparison for each theme |
| Chat Interaction | `chat.spec.ts` | AI chatbot functionality | 1) Send message and verify response appears 2) Verify streaming renders progressively 3) Verify markdown renders correctly 4) Verify mode switching changes behavior 5) Verify multilingual input/output |
| Game Selector | `selector.spec.ts` | Command palette search | 1) Cmd+K opens modal 2) Fuzzy search filters results 3) Selecting game triggers theme change 4) Recent games appear at top 5) Escape closes modal |
| Landing Page | `landing.spec.ts` | Public landing page | 1) Hero section renders with animation 2) Game carousel is interactive 3) CTA navigates to chat 4) Responsive layout at 375px, 768px, 1440px 5) Page load performance (LCP < 2.5s) |
| Animations | `animations.spec.ts` | Visual effects and motion | 1) Verify particle canvas is active 2) Verify reduced-motion disables particles 3) Verify chat messages animate in 4) Verify button hover effects 5) Verify spoiler reveal animation |
| Accessibility | `a11y.spec.ts` | WCAG compliance | 1) All interactive elements have labels 2) Focus management in modals 3) Color contrast meets AA standard 4) Keyboard navigation works 5) Screen reader announcements for chat |
| RAG Pipeline | `rag.spec.ts` | Search integration | 1) Mock Serper API and verify context injection 2) Verify cached results are served 3) Verify fallback when search fails 4) Verify wiki scraping extracts content |
| Mobile | `mobile.spec.ts` | Mobile responsiveness | 1) Touch interactions work 2) Virtual keyboard doesn't obscure input 3) Swipe gestures on carousel 4) Performance on throttled 3G |
| Settings | `settings.spec.ts` | User preferences | 1) Particle density changes take effect 2) Spoiler toggle works 3) Preferences persist in localStorage 4) Reduced motion toggle works |
| Performance | `perf.spec.ts` | Core Web Vitals | 1) LCP < 2.5s 2) FID < 100ms 3) CLS < 0.1 4) Bundle size under budget 5) No memory leaks in particle system |

### 7.2 Playwright Configuration

- **Browsers:** Chromium, Firefox, WebKit
- **Dev server:** started via `webServer` config option
- **Visual regression:** screenshot comparisons enabled for theme transitions
- **CI:** runs on every PR via GitHub Actions
- **Parallelism:** 4 workers
- **Mobile:** device emulation for iPhone 14 and Pixel 7

### 7.3 Test Data & Mocking

- **MSW (Mock Service Worker)** intercepts API calls during testing
- Z AI API responses mocked with pre-recorded conversation fixtures for deterministic testing
- Serper.dev and Tavily responses mocked with saved search result fixtures
- Theme configurations use actual theme files to verify real visual output
- `createMockChat()` utility scaffolds a complete chat session for any test needing pre-existing conversation state

---

## 8. Non-Functional Requirements

| Category | Requirement | Target |
|----------|-------------|--------|
| Performance | Largest Contentful Paint | < 2.5 seconds |
| Performance | First Input Delay | < 100 milliseconds |
| Performance | Cumulative Layout Shift | < 0.1 |
| Performance | Time to First Byte | < 200ms (edge cached) |
| Performance | JavaScript bundle size | < 150 KB gzipped (initial load) |
| Performance | Particle system FPS | > 55 FPS on mid-range devices |
| Accessibility | WCAG compliance | Level AA |
| Accessibility | Keyboard navigation | Full app navigable without mouse |
| Accessibility | Screen reader | All content accessible via ARIA |
| Security | API keys | Server-side only, never exposed to client |
| Security | Rate limiting | Per-IP rate limits on all API routes |
| Security | Input sanitization | All user input sanitized before AI prompt injection |
| Security | CSP headers | Strict Content Security Policy |
| Reliability | Uptime | 99.9% (Vercel SLA) |
| Reliability | Error handling | Graceful degradation if AI or search fails |
| Reliability | Fallback | App functional without search (AI-only mode) |
| SEO | Meta tags | Dynamic OG tags per game page |
| SEO | Sitemap | Auto-generated sitemap for all `/g/` routes |

---

## 9. Development Roadmap

| Phase | Duration | Deliverables |
|-------|----------|-------------|
| Phase 1: Foundation | Weeks 1–2 | Next.js 16 project setup, TypeScript config, Tailwind setup, Vercel deployment pipeline, project structure, CI/CD with GitHub Actions |
| Phase 2: Theme Engine | Weeks 3–4 | Theme provider, CSS variable system, 5 initial themes, particle canvas, theme transition animations, game selector command palette |
| Phase 3: AI Chat Core | Weeks 5–6 | Z AI integration, streaming SSE endpoint, chat UI components, markdown rendering, three chat modes, system prompt architecture |
| Phase 4: RAG Pipeline | Weeks 7–8 | Serper.dev integration, Cheerio wiki scraping, caching layer (Vercel KV), context injection into AI prompts, fallback handling |
| Phase 5: Landing & Polish | Weeks 9–10 | Landing page with all sections, full animation inventory implementation, responsive design, settings panel, accessibility audit |
| Phase 6: Testing & Launch | Weeks 11–12 | Full Playwright test suite, visual regression tests, performance optimization, bug fixes, soft launch, monitoring setup |

---

## 10. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Vercel serverless timeout (10s on Hobby) | High | Medium | Optimize RAG pipeline, use caching aggressively, consider upgrading to Pro plan for 60s timeout |
| Free search API tier exhaustion | Medium | Medium | Implement caching, use Tavily as backup, rate-limit user queries, consider paid tier if traction grows |
| AI hallucination on game-specific facts | High | Medium | RAG pipeline grounds responses in real data, add disclaimer, user feedback loop for corrections |
| Theme performance on low-end devices | Medium | Low | Particle budget caps, reduced-motion support, progressive enhancement, performance testing in CI |
| Z AI API downtime or deprecation | High | Low | Abstract AI client behind interface, easy to swap provider, implement retry with exponential backoff |
| Copyright issues with game assets | Medium | Low | Use only colors/styles inspired by games, no copyrighted imagery, all backgrounds are CSS-generated or licensed |

---

## 11. Glossary

| Term | Definition |
|------|-----------|
| RAG | Retrieval-Augmented Generation — a technique where external data is retrieved and injected into an AI prompt to improve accuracy |
| SSE | Server-Sent Events — a protocol for streaming data from server to client over HTTP |
| LCP | Largest Contentful Paint — a Core Web Vital measuring perceived load speed |
| CLS | Cumulative Layout Shift — a Core Web Vital measuring visual stability |
| FID | First Input Delay — a Core Web Vital measuring interactivity responsiveness |
| Z AI | The AI API provider used for this project, compatible with the Anthropic API format |
| Vercel KV | A serverless Redis-compatible key-value store provided by Vercel |
| MSW | Mock Service Worker — a library for mocking API calls in tests |
| Cheerio | A server-side HTML parsing library for Node.js, used for web scraping |

---

## 12. Approval & Sign-off

This PRD defines the complete scope for GameGuide AI v1.0. Development should proceed in the phased approach outlined in Section 9. All features marked as "Must" priority are required for launch. Features marked as "Should" and "Could" may be deferred to v1.1 based on timeline constraints.

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Owner | | | |
| Tech Lead | | | |
| Design Lead | | | |
| QA Lead | | | |

---

*— End of Document —*
