# PRD: GameGuide AI — Full v1.0 Implementation

## Introduction

GameGuide AI is an AI-powered gaming assistant web application built with Next.js 16 and deployed on Vercel. It provides gamers with an intelligent chatbot delivering real-time tips, character builds, walkthroughs, and solutions across any video game and in any language.

The defining feature is a fully dynamic theming system: when a player selects or mentions a game, the entire website visually transforms — colors, typography, particles, animations — to match that game's aesthetic.

The AI uses Z AI (Anthropic-compatible API) for conversation, combined with a RAG pipeline (Serper.dev, Tavily, Cheerio) for accurate, up-to-date game information.

**Current state:** Fresh Next.js 16 project with Tailwind CSS 4, TypeScript, App Router (`app/` directory at root). No `src/` directory yet. API keys configured in `.env.local`.

---

## Goals

- Deliver an immersive, game-themed AI chat experience with 13+ pre-built visual themes
- Provide three distinct chat modes: Tips & Advice, Build Optimizer, Walkthrough/Unstuck
- Implement a RAG pipeline for accurate, up-to-date game information from web sources
- Support multilingual conversations (auto-detect user language)
- Build a visually impressive landing page showcasing dynamic theming
- Achieve Lighthouse score > 90, LCP < 2.5s, CLS < 0.1
- Deploy on Vercel Hobby tier within serverless constraints (10s timeout)

---

## User Stories

### Phase 1: Foundation (Project Structure & Configuration)

#### US-001: Migrate to src/ directory structure
**Description:** As a developer, I need the project organized under `src/` with proper path aliases so the codebase matches the planned architecture.

**Acceptance Criteria:**
- [ ] Move `app/` into `src/app/`
- [ ] Create directories: `src/components/`, `src/lib/`, `src/hooks/`, `src/types/`, `src/themes/`
- [ ] Update `tsconfig.json` paths: `"@/*": ["./src/*"]`
- [ ] `npm run dev` starts without errors
- [ ] `npm run build` succeeds
- [ ] Typecheck passes

#### US-002: Install core dependencies
**Description:** As a developer, I need all required packages installed so I can build the features.

**Acceptance Criteria:**
- [ ] Install production deps: `framer-motion`, `react-markdown`, `remark-gfm`, `lucide-react`, `cheerio`
- [ ] Install dev deps: `@playwright/test`, `vitest`
- [ ] `npm run build` still succeeds after installation
- [ ] No peer dependency conflicts

#### US-003: Configure global CSS variables and base styles
**Description:** As a developer, I need a CSS custom property system on `:root` so themes can be applied dynamically.

**Acceptance Criteria:**
- [ ] `src/app/globals.css` defines CSS custom properties for: `--color-primary`, `--color-secondary`, `--color-accent`, `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-chat-user`, `--color-chat-ai`, `--font-heading`, `--font-body`, `--border-radius`, `--glow-color`
- [ ] Default values use the "cosmic purple" default theme (`#6C3CE1` accent)
- [ ] Body uses `var(--color-background)` and `var(--color-text)` for base styling
- [ ] Smooth transitions on all CSS variable changes (200ms ease)
- [ ] Typecheck passes

#### US-004: Create TypeScript type definitions
**Description:** As a developer, I need shared type definitions so all components use consistent interfaces.

**Acceptance Criteria:**
- [ ] `src/types/theme.ts` — `GameTheme` interface matching the schema in PRD section 4.1.2 (id, gameName, colors, fonts, particles, background, ui, transitions, metadata)
- [ ] `src/types/chat.ts` — `ChatMessage`, `ChatMode` ('tips' | 'build' | 'walkthrough'), `ChatSession` types
- [ ] `src/types/game.ts` — `Game` interface with id, name, slug, genre, tags, themeId
- [ ] `src/types/search.ts` — `SearchResult`, `RAGContext` types
- [ ] `src/types/ai.ts` — `AIRequest`, `AIResponse`, `SystemPromptConfig` types
- [ ] All types exported from their respective files
- [ ] Typecheck passes

---

### Phase 2: Theme Engine

#### US-005: Create default theme configuration
**Description:** As a developer, I need the default "cosmic purple" theme as the base JSON configuration that defines the theme schema by example.

**Acceptance Criteria:**
- [ ] `src/themes/default.json` contains full theme config with all fields from the `GameTheme` type
- [ ] Default colors: background `#0A0A1A`, accent `#6C3CE1`, text `#E0E0E0`
- [ ] Particles: type "stardust", purple-tinted, count 150
- [ ] Background: gradient type, deep space gradient value
- [ ] `src/themes/index.ts` exports a `themes` map and a `getTheme(slug)` function
- [ ] Typecheck passes

#### US-006: Create all 12 game theme configurations
**Description:** As a player, I want each game to have a unique visual identity so the experience feels immersive for my specific game.

**Acceptance Criteria:**
- [ ] JSON config files created for all 12 games: `dark-souls.json`, `zelda.json`, `cyberpunk-2077.json`, `minecraft.json`, `hollow-knight.json`, `stardew-valley.json`, `god-of-war.json`, `final-fantasy-xiv.json`, `fortnite.json`, `skyrim.json`, `rimworld.json`, `hades.json`
- [ ] Each theme has unique: color palette, particle type, background gradient, font choices, UI border radius, glow color
- [ ] Each config includes `metadata.wikiUrl` for the game's primary wiki
- [ ] All configs validate against the `GameTheme` TypeScript type
- [ ] `src/themes/index.ts` exports all themes in the `themes` map
- [ ] Typecheck passes

#### US-007: Create additional game theme configurations
**Description:** As a player, I want even more games covered so I can find themes for popular titles beyond the initial 12.

**Acceptance Criteria:**
- [ ] Add at least 6 additional themes for popular games (e.g., `pokemon.json`, `gta-v.json`, `valorant.json`, `league-of-legends.json`, `animal-crossing.json`, `persona-5.json`)
- [ ] Each follows the same `GameTheme` schema with unique visual identities
- [ ] All registered in `src/themes/index.ts`
- [ ] Typecheck passes

#### US-008: Build ThemeProvider context
**Description:** As a developer, I need a React context that manages the current theme state and applies CSS variables to the document.

**Acceptance Criteria:**
- [ ] `src/components/theme/ThemeProvider.tsx` creates a React context with `currentTheme`, `setTheme(slug)`, `isTransitioning`
- [ ] On `setTheme()`, all CSS custom properties on `:root` update to match the new theme's colors, fonts, and UI config
- [ ] Theme slug persisted to `localStorage` and restored on mount
- [ ] Provider wraps the app in `src/app/layout.tsx`
- [ ] Typecheck passes

#### US-009: Build particle canvas engine
**Description:** As a player, I want ambient particle effects (snow, embers, sparkles, etc.) floating on screen so the game atmosphere feels alive.

**Acceptance Criteria:**
- [ ] `src/components/theme/ParticleCanvas.tsx` renders a full-viewport canvas behind content
- [ ] Supports particle types: embers, snow, sparkles, rain, spores, stardust, digital-rain, fireflies, blocks, confetti, dust, fire-wisps, crystal-shards, leaves, none
- [ ] Particles use color, count, speed, size from the current theme config
- [ ] Canvas renders at device pixel ratio (max 2x)
- [ ] Capped at 100 particles on mobile, 200 on desktop
- [ ] Particles respond to mouse movement with subtle repulsion
- [ ] `prefers-reduced-motion` disables particle rendering entirely
- [ ] Uses `requestAnimationFrame` loop, maintains 55+ FPS
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-010: Build theme transition animation
**Description:** As a player, I want a smooth animated transition when switching games so the experience feels magical.

**Acceptance Criteria:**
- [ ] `src/components/theme/ThemeTransition.tsx` wraps page content
- [ ] Supports transition types: dissolve, portal, glitch, fade (from theme config)
- [ ] Transition duration ~800ms
- [ ] Old theme fades out, particles disperse, new theme fades in with new particles
- [ ] No layout shift during transition
- [ ] Uses Framer Motion for orchestration
- [ ] Works on mobile
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-011: Build game selector command palette
**Description:** As a player, I want to search and select a game from a command palette so I can quickly switch themes.

**Acceptance Criteria:**
- [ ] `src/components/theme/GameSelector.tsx` renders a modal overlay
- [ ] Opens with `Ctrl+K` / `Cmd+K` keyboard shortcut and via a search icon button in the header
- [ ] Fuzzy search filters the game list as the user types
- [ ] Recently selected games pinned at top (stored in `localStorage`, max 5)
- [ ] Genre filter tabs (RPG, FPS, Platformer, Strategy, etc.)
- [ ] Selecting a game calls `setTheme(slug)` and closes the modal
- [ ] Escape key or clicking backdrop closes modal
- [ ] Modal animates in with scale + backdrop blur (Framer Motion)
- [ ] Results stagger in with 30ms delay per item
- [ ] Keyboard navigation (arrow keys + Enter) works
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-012: Create useTheme hook
**Description:** As a developer, I need a convenient hook to access theme state from any component.

**Acceptance Criteria:**
- [ ] `src/hooks/useTheme.ts` wraps `useContext(ThemeContext)`
- [ ] Returns `{ currentTheme, setTheme, isTransitioning, themes }`
- [ ] Throws descriptive error if used outside ThemeProvider
- [ ] Typecheck passes

---

### Phase 3: AI Chat Core

#### US-013: Build AI client library
**Description:** As a developer, I need a server-side AI client that calls the Z AI API and returns streaming responses.

**Acceptance Criteria:**
- [ ] `src/lib/ai.ts` exports an `streamAIResponse(config)` function
- [ ] Accepts: messages array, system prompt, game context, mode
- [ ] Calls Z AI API at the endpoint from `Z_AI_API_KEY` env var using Anthropic-compatible format
- [ ] Returns a `ReadableStream` for SSE streaming
- [ ] Constructs system prompt from 4 layers: base prompt, game context, mode instructions, RAG context
- [ ] Handles errors gracefully (returns error message in stream)
- [ ] API key never exposed to client
- [ ] Typecheck passes

#### US-014: Build chat API route with SSE streaming
**Description:** As a player, I want to send messages and see the AI response appear token-by-token so it feels responsive.

**Acceptance Criteria:**
- [ ] `src/app/api/chat/route.ts` handles POST requests
- [ ] Accepts body: `{ message, gameSlug, mode, history }`
- [ ] Returns SSE stream (`text/event-stream` content type)
- [ ] AI response includes `game_slug` in metadata for auto-detection
- [ ] Input sanitized before injection into AI prompt
- [ ] Rate limited to 20 req/min per IP (simple in-memory counter)
- [ ] Returns 429 on rate limit exceeded
- [ ] Typecheck passes

#### US-015: Build ChatWindow component
**Description:** As a player, I want a chat interface where I can see my conversation history and interact with the AI.

**Acceptance Criteria:**
- [ ] `src/components/chat/ChatWindow.tsx` renders full chat UI
- [ ] Displays message list with user and AI messages visually distinguished
- [ ] User messages styled with `var(--color-chat-user)`, AI with `var(--color-chat-ai)`
- [ ] Auto-scrolls to latest message
- [ ] Shows typing indicator while AI is responding
- [ ] Responsive layout (full-width on mobile, centered max-width on desktop)
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-016: Build ChatMessage component with markdown rendering
**Description:** As a player, I want AI responses to render rich formatting (bold, lists, code blocks, tables) so information is easy to read.

**Acceptance Criteria:**
- [ ] `src/components/chat/ChatMessage.tsx` renders a single message
- [ ] AI messages rendered through `react-markdown` with `remark-gfm` plugin
- [ ] Supports: bold, italic, code blocks (with syntax highlighting via theme colors), tables, lists, headings
- [ ] User messages rendered as plain text
- [ ] Messages animate in with Framer Motion (slide up + fade in, 50ms stagger)
- [ ] Copy-to-clipboard button on AI messages
- [ ] Timestamp displayed subtly
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-017: Build ChatInput component
**Description:** As a player, I want a text input area to type my questions and send them to the AI.

**Acceptance Criteria:**
- [ ] `src/components/chat/ChatInput.tsx` renders textarea + send button
- [ ] Sends message on Enter key (Shift+Enter for newline)
- [ ] Send button disabled while AI is responding or input is empty
- [ ] Input field styled with theme colors (`var(--color-border)`, focus glow with `var(--color-accent)`)
- [ ] Placeholder text changes based on current mode ("Ask for tips...", "Describe your build...", "Where are you stuck?")
- [ ] Auto-resizes textarea up to 4 lines
- [ ] Error shake animation (CSS keyframes) when submission fails
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-018: Build TypingIndicator component
**Description:** As a player, I want to see a visual indicator when the AI is processing my question.

**Acceptance Criteria:**
- [ ] `src/components/chat/TypingIndicator.tsx` renders three bouncing dots
- [ ] Dots use theme accent color with pulsing glow effect
- [ ] CSS keyframes animation with staggered timing per dot
- [ ] Shows only when AI is actively responding
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-019: Build SpoilerBlock component
**Description:** As a player, I want spoiler content hidden behind a blurred overlay so I can choose whether to reveal it.

**Acceptance Criteria:**
- [ ] `src/components/chat/SpoilerBlock.tsx` wraps content in a blurred/hidden container
- [ ] Click or tap reveals content with blur-to-clear animation (Framer Motion, 300ms)
- [ ] Label "Click to reveal spoiler" shown on the blurred block
- [ ] Respects the global spoiler protection setting (when off, shows content immediately)
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-020: Build FeedbackButtons component
**Description:** As a player, I want to give thumbs up/down feedback on AI responses so I can indicate quality.

**Acceptance Criteria:**
- [ ] `src/components/chat/FeedbackButtons.tsx` renders thumbs up and thumbs down icons (Lucide)
- [ ] Click sends feedback to `/api/feedback` endpoint
- [ ] Visual confirmation on click (filled icon, brief sparkle animation on thumbs up)
- [ ] Only one rating per message (toggle between up/down or deselect)
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-021: Build chat mode selector
**Description:** As a player, I want to switch between Tips, Build Optimizer, and Walkthrough modes so the AI adjusts its response style.

**Acceptance Criteria:**
- [ ] Mode toggle buttons rendered above the chat input (or in chat header)
- [ ] Three modes with icons: Tips & Advice (lightbulb), Build Optimizer (wrench), Walkthrough (map)
- [ ] Active mode has sliding indicator with spring physics (Framer Motion)
- [ ] Content cross-fades on mode switch (200ms)
- [ ] Selected mode passed to `/api/chat` on each request
- [ ] Mode persists per game session in state
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-022: Build useChat hook
**Description:** As a developer, I need a hook that manages chat state, message sending, SSE streaming, and history.

**Acceptance Criteria:**
- [ ] `src/hooks/useChat.ts` returns `{ messages, sendMessage, isLoading, mode, setMode, retry, clearHistory }`
- [ ] `sendMessage()` calls `/api/chat`, reads the SSE stream, and appends tokens to the latest AI message in real-time
- [ ] Message history persisted in `localStorage` keyed by game slug
- [ ] History restored on mount for the current game
- [ ] `retry()` regenerates the last AI response (replaces it)
- [ ] `clearHistory()` removes stored messages for current game
- [ ] Typecheck passes

#### US-023: Build feedback API route
**Description:** As a developer, I need an endpoint to store user feedback for analytics.

**Acceptance Criteria:**
- [ ] `src/app/api/feedback/route.ts` handles POST requests
- [ ] Accepts body: `{ messageId, rating: 'up' | 'down', gameSlug, mode }`
- [ ] Stores feedback (logged to console for v1, structured for future analytics integration)
- [ ] Rate limited to 60 req/min per IP
- [ ] Returns 200 on success
- [ ] Typecheck passes

#### US-024: Build retry button on AI messages
**Description:** As a player, I want to regenerate an unhelpful response so I can get a better answer.

**Acceptance Criteria:**
- [ ] Retry icon button (Lucide `RefreshCw`) shown on the last AI message only
- [ ] Clicking retry calls `useChat.retry()` — replaces last AI message with new streamed response
- [ ] Button disabled while AI is responding
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-025: Implement auto game detection from AI responses
**Description:** As a player, I want the AI to detect which game I'm asking about and switch the theme automatically.

**Acceptance Criteria:**
- [ ] `src/hooks/useGameDetection.ts` hook reads `game_slug` from AI response metadata
- [ ] If detected slug differs from current theme, calls `setTheme(slug)`
- [ ] User can override auto-detection by manually selecting a game
- [ ] Only triggers theme switch if the detected game exists in the themes database
- [ ] Typecheck passes

#### US-026: Implement multilingual chat
**Description:** As a non-English-speaking player, I want to write in my language and receive answers in the same language.

**Acceptance Criteria:**
- [ ] System prompt includes instruction: "Always respond in the same language the user writes in"
- [ ] AI correctly responds in French, Spanish, Japanese, Portuguese, German when user writes in those languages
- [ ] Game-specific terms remain in their original language
- [ ] No translation API required — handled natively by the AI model
- [ ] Typecheck passes

---

### Phase 4: RAG Pipeline

#### US-027: Build Serper.dev search integration
**Description:** As a developer, I need a function that searches the web for game-related content via Serper.dev.

**Acceptance Criteria:**
- [ ] `src/lib/search.ts` exports `searchWeb(query, gameSlug)` function
- [ ] Calls Serper.dev REST API using `SERPER_API_KEY` from env
- [ ] Returns top 3-5 results with title, URL, and snippet
- [ ] Adds game name to search query for relevance
- [ ] Handles API errors gracefully (returns empty results, logs error)
- [ ] Typecheck passes

#### US-028: Build Tavily backup search
**Description:** As a developer, I need a fallback search provider when Serper.dev fails or is exhausted.

**Acceptance Criteria:**
- [ ] `src/lib/search.ts` exports `searchWebFallback(query, gameSlug)` function
- [ ] Calls Tavily REST API using `TAVILY_API_KEY` from env
- [ ] Returns pre-cleaned content (Tavily provides this natively)
- [ ] Used automatically when Serper.dev returns an error
- [ ] Typecheck passes

#### US-029: Build Cheerio wiki scraper
**Description:** As a developer, I need a function that scrapes and cleans content from game wiki pages.

**Acceptance Criteria:**
- [ ] `src/lib/scraper.ts` exports `scrapeWikiPage(url)` function
- [ ] Fetches HTML from the given URL
- [ ] Uses Cheerio to extract main content (article body, tables, stat blocks)
- [ ] Strips navigation, ads, sidebars, scripts, styles
- [ ] Returns cleaned text truncated to ~2,000 tokens
- [ ] Handles fetch errors gracefully
- [ ] Works with Fandom wikis and other common game wiki formats
- [ ] Typecheck passes

#### US-030: Build caching layer
**Description:** As a developer, I need a caching system to minimize API calls and speed up repeated queries.

**Acceptance Criteria:**
- [ ] `src/lib/cache.ts` exports `getCached(key)`, `setCached(key, value, ttlSeconds)` functions
- [ ] In-memory LRU cache for hot queries within the same serverless invocation
- [ ] If `KV_REST_API_URL` and `KV_REST_API_TOKEN` env vars are set, uses Vercel KV for cross-request caching
- [ ] Falls back gracefully to in-memory only if Vercel KV is not configured
- [ ] Wiki content cached with 24h TTL, search results with 1h TTL
- [ ] Typecheck passes

#### US-031: Build RAG search API route
**Description:** As a developer, I need an endpoint that orchestrates the full RAG search pipeline.

**Acceptance Criteria:**
- [ ] `src/app/api/search/route.ts` handles POST requests
- [ ] Accepts body: `{ query, gameSlug }`
- [ ] Flow: check cache → if miss, search web → scrape top wiki results → cache results → return cleaned context
- [ ] Returns `{ context: string, sources: { title, url }[] }`
- [ ] Rate limited to 10 req/min per IP
- [ ] Total execution fits within 10s Vercel Hobby timeout
- [ ] Typecheck passes

#### US-032: Integrate RAG context into chat API
**Description:** As a player, I want the AI to use up-to-date wiki information so answers reflect the latest patches and meta.

**Acceptance Criteria:**
- [ ] `/api/chat` route calls the search pipeline before sending to AI
- [ ] RAG context injected as Layer 4 of the system prompt, clearly marked as reference material
- [ ] AI cites sources when drawing from retrieved content
- [ ] If search fails, AI responds using training data only (graceful degradation)
- [ ] AI acknowledges when info might be outdated
- [ ] Typecheck passes

#### US-033: Build games API route
**Description:** As a developer, I need an endpoint that returns the full game database for the game selector.

**Acceptance Criteria:**
- [ ] `src/app/api/games/route.ts` handles GET requests
- [ ] Returns the complete game list with id, name, slug, genre, tags
- [ ] Response cached at edge (static, long TTL)
- [ ] No rate limit needed (static data)
- [ ] Typecheck passes

---

### Phase 5: Landing Page & Polish

#### US-034: Build app layout with header
**Description:** As a player, I want a consistent header with the logo, game selector trigger, and settings access.

**Acceptance Criteria:**
- [ ] `src/app/layout.tsx` wraps all pages with ThemeProvider, ParticleCanvas, and ThemeTransition
- [ ] Header contains: GameGuide AI logo (text-based with accent glow pulse every 3s), game selector search icon/button, settings gear icon
- [ ] Header uses theme colors and is responsive
- [ ] Logo pulse animation uses current theme accent color
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-035: Build Hero section
**Description:** As a new visitor, I want an impressive hero section that immediately communicates what the product does.

**Acceptance Criteria:**
- [ ] `src/components/landing/Hero.tsx` renders animated gradient background (default cosmic theme)
- [ ] Tagline with typewriter animation effect
- [ ] Prominent CTA button ("Start Chatting" or similar) that navigates to chat
- [ ] Responsive at 375px, 768px, 1440px
- [ ] Scroll-reveal animation (fade up on viewport entry, Intersection Observer)
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-036: Build GameCarousel section
**Description:** As a visitor, I want to see a carousel of popular games that previews each game's theme on hover.

**Acceptance Criteria:**
- [ ] `src/components/landing/GameCarousel.tsx` renders horizontally scrollable game cards
- [ ] Each card shows game name and a visual preview (gradient/color swatch of the theme)
- [ ] On hover, the section's background shifts to preview that game's colors and particles
- [ ] Touch/swipe support on mobile
- [ ] Staggered scroll-reveal animation (100ms between cards)
- [ ] Clicking a game card navigates to `/g/[slug]`
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-037: Build FeatureCards section
**Description:** As a visitor, I want to understand the three chat modes (Tips, Build, Walkthrough) with visual icons.

**Acceptance Criteria:**
- [ ] `src/components/landing/FeatureCards.tsx` renders three cards with animated icons
- [ ] Each card: icon (Lucide), title, short description for one chat mode
- [ ] Cards animate in on scroll (Intersection Observer, staggered)
- [ ] Responsive grid: 3 columns on desktop, stacked on mobile
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-038: Build LiveDemo section
**Description:** As a visitor, I want to see a mini embedded chat demo so I understand the experience before starting.

**Acceptance Criteria:**
- [ ] `src/components/landing/LiveDemo.tsx` renders a contained chat preview
- [ ] Pre-loaded with 2-3 example messages showing an AI interaction
- [ ] Styled with the default theme's chat bubble colors
- [ ] Not interactive (display only) — with CTA to "Try it yourself"
- [ ] Scroll-reveal animation
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-039: Build landing page
**Description:** As a visitor, I want the landing page to combine Hero, GameCarousel, FeatureCards, LiveDemo, and Footer into a cohesive experience.

**Acceptance Criteria:**
- [ ] `src/app/page.tsx` composes all landing sections in order: Hero → GameCarousel → FeatureCards → LiveDemo → Footer
- [ ] Footer contains branding, subtle particle effect mention, and link attribution
- [ ] Full responsive layout at 375px, 768px, 1440px breakpoints
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-040: Build game-specific chat page with URL routing
**Description:** As a player, I want to visit `/g/dark-souls-3` and have the theme and chat pre-loaded for that game.

**Acceptance Criteria:**
- [ ] `src/app/g/[slug]/page.tsx` is a dynamic route
- [ ] On load, sets the theme to match the URL slug
- [ ] Renders the ChatWindow component with the game context pre-set
- [ ] If slug doesn't match a known game, uses default theme and lets AI detect context
- [ ] SEO: dynamic meta tags and OG image per game
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-041: Build reusable UI components
**Description:** As a developer, I need shared UI primitives styled with theme CSS variables.

**Acceptance Criteria:**
- [ ] `src/components/ui/Button.tsx` — themed button with hover scale(1.05) + glow shadow, 200ms ease-out
- [ ] `src/components/ui/Input.tsx` — themed input with focus border/glow transition (150ms)
- [ ] `src/components/ui/Modal.tsx` — backdrop blur overlay with Framer Motion enter/exit
- [ ] `src/components/ui/Skeleton.tsx` — loading shimmer with theme-colored gradient
- [ ] `src/components/ui/Badge.tsx` — small label component with theme colors
- [ ] All components use CSS variables, not hardcoded colors
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-042: Build SettingsPanel
**Description:** As a player, I want to customize theme intensity, particle density, spoiler protection, and reduced motion.

**Acceptance Criteria:**
- [ ] `src/components/settings/SettingsPanel.tsx` renders in a slide-out panel or modal from header gear icon
- [ ] Settings: theme intensity (subtle/medium/full), particle density (none/low/medium/high), spoiler protection (on/off), reduced motion (auto/on/off), sound effects (off by default), chat history (keep/clear button)
- [ ] All preferences stored in `localStorage` and applied immediately without reload
- [ ] `prefers-reduced-motion` auto-detected for reduced motion default
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-043: Build useMediaQuery hook
**Description:** As a developer, I need a hook to detect screen size and system preferences for responsive behavior.

**Acceptance Criteria:**
- [ ] `src/hooks/useMediaQuery.ts` returns boolean for a given media query string
- [ ] Used for detecting mobile breakpoints and `prefers-reduced-motion`
- [ ] SSR-safe (returns default value on server)
- [ ] Typecheck passes

#### US-044: Implement chat export
**Description:** As a player, I want to save my conversation as a markdown file so I can reference it later.

**Acceptance Criteria:**
- [ ] Export button in chat header or settings
- [ ] Generates a `.md` file with all messages, formatted with user/AI labels
- [ ] Downloads via browser download API
- [ ] File named `gameguide-{game-slug}-{date}.md`
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

#### US-045: Implement loading skeletons
**Description:** As a player, I want to see themed shimmer placeholders while content loads so the app feels fast.

**Acceptance Criteria:**
- [ ] Chat messages show skeleton blocks while loading
- [ ] Game selector shows skeleton cards during initial load
- [ ] Skeleton shimmer gradient uses theme colors
- [ ] Typecheck passes
- [ ] Verify in browser using dev server

---

### Phase 6: Accessibility, Performance & Testing

#### US-046: Implement keyboard navigation and focus management
**Description:** As a keyboard-only user, I want to navigate the entire app without a mouse.

**Acceptance Criteria:**
- [ ] Tab order follows logical flow: header → game selector → mode toggle → chat input
- [ ] Focus trapped inside modals (game selector, settings)
- [ ] Focus returned to trigger element when modal closes
- [ ] All interactive elements have visible focus indicators using theme accent
- [ ] Typecheck passes

#### US-047: Implement ARIA labels and screen reader support
**Description:** As a screen reader user, I want all content to be accessible with proper announcements.

**Acceptance Criteria:**
- [ ] All interactive elements have `aria-label` or visible label
- [ ] Chat messages have `role="log"` with `aria-live="polite"` for new messages
- [ ] Theme transitions announced to screen readers
- [ ] Modal has `role="dialog"` with `aria-modal="true"`
- [ ] Spoiler blocks accessible with `aria-expanded`
- [ ] Color contrast meets WCAG AA for all themes
- [ ] Typecheck passes

#### US-048: Implement performance optimizations
**Description:** As a player, I want the app to load fast and run smoothly.

**Acceptance Criteria:**
- [ ] Lighthouse score > 90 on landing page
- [ ] LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] JavaScript bundle < 150 KB gzipped (initial load)
- [ ] Particle system maintains 55+ FPS on mid-range devices
- [ ] Theme JSON files loaded dynamically (not all bundled in initial load)
- [ ] Images (if any) use `next/image` with proper sizing
- [ ] Fonts loaded via `next/font` to prevent FOIT/FOUT

#### US-049: Implement Content Security Policy and security headers
**Description:** As a developer, I need proper security headers to protect against XSS and other attacks.

**Acceptance Criteria:**
- [ ] CSP headers configured in `next.config.ts` or middleware
- [ ] API keys validated as server-side only (never in client bundles)
- [ ] User input sanitized in all API routes before prompt injection
- [ ] Rate limiting functional on all API routes
- [ ] Typecheck passes

#### US-050: Set up Playwright test configuration
**Description:** As a developer, I need Playwright configured so I can run E2E tests.

**Acceptance Criteria:**
- [ ] `playwright.config.ts` at project root
- [ ] Browsers: Chromium, Firefox, WebKit
- [ ] Dev server started via `webServer` config
- [ ] Mobile device emulation for iPhone 14 and Pixel 7
- [ ] Screenshot comparison enabled
- [ ] 4 parallel workers
- [ ] `tests/e2e/` directory created
- [ ] `npm run test:e2e` script added to `package.json`
- [ ] Typecheck passes

#### US-051: Write theme switching E2E tests
**Description:** As a developer, I need tests verifying that theme switching works correctly across browsers.

**Acceptance Criteria:**
- [ ] `tests/e2e/theme.spec.ts` with tests for:
  - CSS variables update on game selection
  - Particle canvas renders correct particle type
  - Transition animation plays
  - Theme persists on page reload
  - Screenshot comparison for at least 3 themes
- [ ] All tests pass on Chromium

#### US-052: Write chat interaction E2E tests
**Description:** As a developer, I need tests verifying the full chat flow works.

**Acceptance Criteria:**
- [ ] `tests/e2e/chat.spec.ts` with tests for:
  - Send message and verify response appears
  - Streaming renders progressively (mocked API)
  - Markdown renders correctly in AI response
  - Mode switching changes placeholder text
  - Chat history persists in localStorage
- [ ] All tests pass on Chromium

#### US-053: Write game selector E2E tests
**Description:** As a developer, I need tests verifying the command palette works.

**Acceptance Criteria:**
- [ ] `tests/e2e/selector.spec.ts` with tests for:
  - Ctrl+K / Cmd+K opens modal
  - Fuzzy search filters results correctly
  - Selecting a game triggers theme change
  - Recent games appear at top
  - Escape closes modal
  - Keyboard navigation works (arrows + Enter)
- [ ] All tests pass on Chromium

#### US-054: Write landing page E2E tests
**Description:** As a developer, I need tests verifying the landing page renders and performs correctly.

**Acceptance Criteria:**
- [ ] `tests/e2e/landing.spec.ts` with tests for:
  - Hero section renders with content
  - Game carousel is scrollable
  - CTA button navigates to chat
  - Responsive layout at 375px, 768px, 1440px
  - Page loads within performance budget
- [ ] All tests pass on Chromium

#### US-055: Write accessibility E2E tests
**Description:** As a developer, I need automated accessibility checks.

**Acceptance Criteria:**
- [ ] `tests/e2e/a11y.spec.ts` with tests for:
  - All interactive elements have accessible labels
  - Focus management in modals
  - Keyboard navigation through chat flow
  - Color contrast (programmatic check where possible)
- [ ] All tests pass on Chromium

#### US-056: Write mobile E2E tests
**Description:** As a developer, I need tests verifying mobile responsiveness.

**Acceptance Criteria:**
- [ ] `tests/e2e/mobile.spec.ts` with tests for:
  - Touch interactions work (game selector, mode toggle)
  - Chat input not obscured by virtual keyboard viewport
  - Swipe gesture on game carousel
  - Reduced particle count on mobile viewport
- [ ] All tests pass on Chromium with mobile emulation

#### US-057: Set up Vitest for unit tests
**Description:** As a developer, I need a unit testing framework for utility functions and hooks.

**Acceptance Criteria:**
- [ ] Vitest configured in the project
- [ ] `npm run test:unit` script added
- [ ] Unit tests for: `getTheme()`, cache functions, search query builder, system prompt construction
- [ ] All unit tests pass
- [ ] Typecheck passes

---

## Functional Requirements

- FR-1: The system must dynamically apply CSS custom properties to `:root` when a game theme is selected, updating all colors, fonts, and UI variables within 100ms
- FR-2: The system must render a full-viewport particle canvas with theme-specific particle types at 55+ FPS
- FR-3: The system must play an 800ms animated transition when switching between game themes
- FR-4: The system must provide a fuzzy-searchable command palette (`Ctrl/Cmd+K`) listing all available games
- FR-5: The system must stream AI responses token-by-token via SSE from the `/api/chat` endpoint
- FR-6: The system must support three chat modes (Tips, Build Optimizer, Walkthrough) with distinct AI behavior per mode
- FR-7: The system must detect the user's input language and respond in the same language
- FR-8: The system must wrap spoiler content in collapsible blocks that require user interaction to reveal
- FR-9: The system must execute a RAG pipeline (web search → wiki scrape → context injection) within the 10s Vercel Hobby timeout
- FR-10: The system must cache search results (1h TTL) and wiki content (24h TTL) to minimize API calls
- FR-11: The system must persist chat history per game in `localStorage` and restore it on page load
- FR-12: The system must persist user preferences (theme, particles, spoiler setting) in `localStorage`
- FR-13: The system must rate-limit API routes: `/api/chat` (20/min), `/api/search` (10/min), `/api/feedback` (60/min) per IP
- FR-14: The system must automatically detect the game from AI response metadata and switch theme accordingly
- FR-15: The system must pre-load game themes via URL routing (`/g/[slug]`)
- FR-16: The system must render a landing page with Hero, GameCarousel, FeatureCards, LiveDemo, and Footer sections
- FR-17: The system must support 18+ game themes (12 original + 6 additional) plus a default cosmic theme
- FR-18: The system must respect `prefers-reduced-motion` by disabling particles and simplifying all animations
- FR-19: The system must never expose API keys (`Z_AI_API_KEY`, `SERPER_API_KEY`, `TAVILY_API_KEY`) to the client bundle
- FR-20: The system must gracefully degrade to AI-only mode if the RAG search pipeline fails

---

## Non-Goals (Out of Scope for v1.0)

- User accounts / authentication — no login, no user profiles
- Server-side chat history persistence — localStorage only
- AI fine-tuning or custom model training
- Real-time multiplayer features
- Native mobile app (PWA considered for v1.1)
- Admin dashboard for analytics
- Paid/premium tier features
- Community-contributed themes (themes are developer-added only)
- Sound/audio effects (infrastructure optional, disabled by default, not a priority)
- Automated game database updates (manual additions via code)
- Social sharing of builds or conversations
- Browser extension

---

## Design Considerations

- **Visual identity:** Cosmic purple/indigo as the default brand palette. Each game theme is a complete visual overhaul, not just a color swap.
- **Typography:** Use `next/font` to load Google Fonts dynamically per theme. Fallback to system fonts if custom font fails to load.
- **Responsive breakpoints:** 375px (mobile), 768px (tablet), 1440px (desktop)
- **Dark-first design:** All themes assume a dark background. No light mode toggle needed for v1.
- **Animation budget:** Total animation JS < 15 KB gzipped. Prefer CSS animations for simple effects, Framer Motion for layout and orchestration only.
- **Existing components:** The project uses Tailwind CSS 4 — leverage utility classes extensively. Use CSS custom properties for all theme-dependent values.

---

## Technical Considerations

- **Next.js 16 App Router** with server components for layout and client components for interactive features
- **Vercel Hobby tier** — 10s serverless function timeout is the primary constraint for RAG pipeline
- **Z AI API** is Anthropic-compatible — use the same request/response format as Anthropic's Claude API
- **No database** — all persistence is `localStorage` (client) + Vercel KV cache (server, optional)
- **Path aliases** — `@/` maps to `./src/` via tsconfig
- **Bundle splitting** — theme JSON files should be dynamically imported, not statically bundled
- **SSE streaming** — use Web Streams API in route handlers for token-by-token delivery
- **Particle performance** — offload to canvas, avoid DOM-based particle systems
- **`prefers-reduced-motion`** — must be respected globally; use `useMediaQuery` hook
- **Environment variables:** `Z_AI_API_KEY`, `SERPER_API_KEY`, `TAVILY_API_KEY`, `KV_REST_API_URL` (optional), `KV_REST_API_TOKEN` (optional)

---

## Success Metrics

- Lighthouse performance score > 90 on landing page
- LCP < 2.5 seconds on initial load
- CLS < 0.1 across all pages
- Particle system maintains 55+ FPS on mid-range hardware
- All 10 Playwright E2E test suites passing
- Theme switch completes in < 800ms with no layout shift
- AI response starts streaming within 2 seconds of user message
- Full RAG pipeline completes within 10 seconds (Vercel Hobby timeout)
- JavaScript initial bundle < 150 KB gzipped

---

## Open Questions

1. **Vercel KV setup:** Is the Vercel KV (Redis) addon already configured, or should the caching layer be in-memory only for initial development?
2. **Font licensing:** Should all theme fonts be from Google Fonts (free), or are self-hosted fonts acceptable?
3. **Rate limiting persistence:** In-memory rate limiting resets on each serverless cold start. Is this acceptable for v1, or should rate limits be persisted in KV?
4. **Chat history limits:** Should there be a maximum number of messages stored per game in localStorage (e.g., 100 messages) to prevent storage bloat?
5. **AI model selection:** Which specific model should be used via Z AI? (e.g., Claude Sonnet equivalent for speed, or Claude Opus equivalent for quality)
