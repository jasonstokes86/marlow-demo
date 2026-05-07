# Marlow Demo — Standalone Premium UI for Eastside Intel

**Goal:** Build a standalone Next.js app that demonstrates the Marlow premium UI vision. Deploy to Railway as a fresh service with its own URL. Independent from the main Eastside Intel app.

**Working directory:** `/Users/administrator/clawd/projects/marlow-demo`
**Reference design:** `/Users/administrator/clawd/projects/intel-mockups/demo/index.html` (read this first — design source of truth)
**Reference v2:** `/Users/administrator/clawd/projects/intel-mockups/today-screen-v2.html`

---

## Architecture

- **Framework:** Next.js 15 (App Router) with TypeScript
- **Styling:** Tailwind CSS v4
- **Hosting:** Railway (new project, new service, new URL)
- **Data:** Mocked initially (hardcoded demo data) — no backend, no DB
- **Repo:** Push to GitHub as `marlow-demo` (new repo under jasonstokes86)

---

## Phase 1: Initialize Next.js project

In `/Users/administrator/clawd/projects/marlow-demo`:

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --no-eslint
```

Then:
- Initialize git: `git init`
- First commit: "Initial Next.js scaffold"

---

## Phase 2: Design System Foundation

### 2.1 Add design tokens

Update `app/globals.css` with the full Marlow design token system:

```css
:root {
  --marlow-bg-base: #08080a;
  --marlow-bg-layer-1: #0e0e11;
  --marlow-bg-layer-2: #15151a;
  --marlow-bg-layer-3: #1c1c22;

  --marlow-text-primary: rgba(255, 255, 255, 0.96);
  --marlow-text-secondary: rgba(255, 255, 255, 0.62);
  --marlow-text-tertiary: rgba(255, 255, 255, 0.40);
  --marlow-text-quiet: rgba(255, 255, 255, 0.28);

  --marlow-accent-violet: #b8a4ff;
  --marlow-accent-violet-deep: #7e6cff;
  --marlow-accent-violet-glow: rgba(184, 164, 255, 0.18);

  --marlow-semantic-green: #7dd3a8;
  --marlow-semantic-amber: #e8b87d;
  --marlow-semantic-critical: #ff8b8b;
}

body {
  background: var(--marlow-bg-base);
  color: var(--marlow-text-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
  font-feature-settings: "tnum";
}

/* Animated ambient backdrop */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: 
    radial-gradient(ellipse 1200px 800px at 50% -20%, rgba(184, 164, 255, 0.08), transparent 70%),
    radial-gradient(ellipse 1000px 600px at 80% 100%, rgba(125, 211, 168, 0.04), transparent 70%);
  animation: drift 28s ease-in-out infinite;
  pointer-events: none;
  z-index: -1;
}

@keyframes drift {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
```

### 2.2 Build component library in `components/marlow/`

Create these typed React components:

1. **`MarlowSidebar.tsx`** (244px wide) — brand mark + nav groups + AI team list
2. **`MarlowRail.tsx`** (320px wide) — AI team status, data connections, store card
3. **`MarlowGreeting.tsx`** — "Morning, [name]." + secondary line
4. **`MarlowCard.tsx`** — Glass card with badge eyebrow, metric, narrative, sparkline, actions
5. **`MarlowBadge.tsx`** — Pill with variants: good, caution, info, critical
6. **`MarlowMetric.tsx`** — Large display number with tabular figures + animation
7. **`MarlowButton.tsx`** — Primary (violet) and secondary (glass)
8. **`MarlowSparkline.tsx`** — Inline SVG sparkline
9. **`MarlowChatDock.tsx`** — Floating bottom-right chat dock
10. **`MarlowVoiceOverlay.tsx`** — Full-screen voice mode with waveform + transcript
11. **`MarlowSpotlight.tsx`** — Cmd+K search overlay
12. **`MarlowStateTabs.tsx`** — Tab switcher for Cards / Voice / Chat / Drilldown

All components fully typed, use Tailwind classes + the CSS variables.

---

## Phase 3: The Today Screen

`app/page.tsx` — main route. Layout:

```
[Sidebar] [Main: Greeting + Tabs + Cards] [Rail]
```

Cards on the Today screen (mocked data — be specific and realistic):

1. **Revenue Win** (good) — "£8,420" — "Holly's Instagram story drove the spike. Her audience buys at full price — zero discount-seeking." — Buttons: "Thank Holly", "Brief Matt"
2. **Stockout Warning** (caution) — "Linen Trouser" — "3 days to stockout. Demand trending +24% week-over-week. Recommend immediate reorder or pre-order page." — Buttons: "Reorder Now", "Set Pre-order"
3. **SEO Opportunity** (info) — "+34 Keywords" — "Linen Trousers content is ranking in 11-20 now (6 queries). Content refresh + internal linking could push to top 10." — Buttons: "Brief Sage", "View Opportunity"
4. **Ads Insight** (info) — "+£1,240" — "New audience (Female, 25-34, Fashion Interest) hitting 3.2x ROAS. Scaling budget by 40% recommended — room to 5x cap." — Buttons: "Scale Campaign", "Review Cohort"

Each card animates in staggered (cardReveal animation, 0.1s delay between cards).

---

## Phase 4: Multiple States via Tabs

The state tabs at top let user switch between:

- **Cards** (default — Today briefing)
- **Voice Briefing** — Click "Start Briefing" → opens full-screen voice overlay
- **Chat** — Mock conversation with Sage agent
- **Drilldown** — Linen Trousers product deep-dive (4 KPI tiles in 2x2 grid)

All states should be polished, not placeholder.

---

## Phase 5: Interactions

1. **Cmd+K / Ctrl+K** — Opens spotlight search overlay with mock results (Today, Chat with Sage, Reports, Linen Trousers, etc.)
2. **Voice mode** — Tab → "Start Briefing" → Full overlay with animated waveform + scripted transcript + 3 quick-action buttons (Tell me more about stockout / Linen Trousers action plan / Scale Max's campaign)
3. **Sidebar nav** — Click items to highlight active state (no navigation needed since this is a one-page demo)
4. **Hover states** — All cards lift 2px on hover with smooth transitions
5. **Escape** — Closes spotlight and voice mode

---

## Phase 6: Deploy to Railway

### 6.1 Create production Dockerfile (or use Railway's Next.js detection)

Railway detects Next.js automatically. But for reliability, add `railway.json`:

```json
{
  "$schema": "https://railway.com/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run start",
    "healthcheckPath": "/",
    "healthcheckTimeout": 100,
    "restartPolicyType": "ON_FAILURE"
  }
}
```

### 6.2 Add `next.config.ts` with output: 'standalone' if needed

### 6.3 Push to GitHub

```bash
gh repo create marlow-demo --public --source=. --remote=origin --push
```

(If `gh` not available, create repo via API or have user do it.)

### 6.4 Deploy to Railway

Use the Railway CLI:

```bash
railway login --browserless  # if not already logged in
railway init  # create new project named "marlow-demo"
railway up  # deploy
railway domain  # generate public URL
```

The Railway token to use: **`35c6970d-5093-4066-8df7-53a6379c67db`** (Jason's prod token, has full account access)

Set via env: `export RAILWAY_TOKEN=35c6970d-5093-4066-8df7-53a6379c67db`

---

## Phase 7: Verification

After deploy:
1. Curl the public URL — confirm HTTP 200
2. Print final summary with:
   - GitHub repo URL
   - Railway public URL
   - List of what was built
   - Any caveats or known issues

---

## CRITICAL CONSTRAINTS

- **Do NOT modify** anything outside `/Users/administrator/clawd/projects/marlow-demo/`
- **Do NOT touch** the existing `eastsideintel-combined` repo or its Railway services
- **Do NOT use** the prod database, prod env vars, or prod store data
- **Mock everything** — this is a UI demo, not a real app
- **Build for static demo** — no auth, no API, no DB
- **If Railway deploy fails** — push GitHub repo first and report the issue. Don't keep retrying.

---

## Quality Bar

This demo is going to be shared with Jason's team. It needs to:
- Look polished, not prototype-y
- Feel responsive (smooth animations, no jank)
- Match the design vision from `intel-mockups/demo/index.html`
- Work on desktop primarily (responsive nice-to-have)

Ship Apple-grade. Don't ship "looks like every other AI dashboard."

---

## Workflow

1. Read this entire spec
2. Read the two HTML mockup files
3. Execute phases 1-7 in order
4. Commit after each phase with descriptive messages
5. Report back with final URLs when done

Don't ask for permission between phases. Just go.
