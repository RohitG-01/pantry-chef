# 🍳 PantryChef

> **AI-powered recipe generator** — enter what's in your fridge, get recipes you can actually cook tonight.

Built with **Angular 19**, **Tailwind CSS v4**, **NgRx Signals**, and the **Claude AI API**.
Every major Angular concept is demonstrated in real, production-quality code.

---

## 📸 App Screenshots

```
┌─────────────────────────────────────────────────────────────────┐
│  🍳 PantryChef                                                  │
│ ─────────────────────────────────────────────────────────────── │
│  🧺 My Pantry   │  🥦 Eggs  ✅  │  🥩 Salmon  ✅  │  🧂 Pasta  │
│  🤖 AI Recipes  │  🌿 Spinach ⚠️ │  🥛 Milk  3d   │            │
│  📅 Meal Plan   │─────────────────────────────────────────────  │
│  🛒 Grocery     │   [🤖 Generate AI Recipes from Pantry]        │
│  👤 Profile     │                                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🗺️ App Pages

| Page | Route | Description |
|------|-------|-------------|
| 🧺 My Pantry | `/pantry` | Add/manage ingredients with freshness tracking |
| 🤖 AI Recipes | `/recipes` | Claude AI generates recipes from your pantry |
| 📖 Recipe Detail | `/recipes/:id` | Step-by-step instructions, nutrition, planner CTA |
| 📅 Meal Planner | `/planner` | Drag recipes into a weekly calendar grid |
| 🛒 Grocery List | `/grocery` | Auto-generated from meal plan, check off as you shop |
| 👤 Profile | `/profile` | Dietary preferences, serving size, account |
| 🔐 Login | `/login` | Auth screen (public route, no guard) |

---

## 🧠 Angular 19 Concepts Demonstrated

| Concept | File(s) |
|---------|---------|
| **Standalone Components** | Every component — no NgModule |
| **Signals** (`signal()`) | `auth.service.ts`, `pantry.store.ts`, all components |
| **Computed Signals** | `pantry.store.ts`, `grocery-list.component.ts` |
| **Effects** (`effect()`) | `auth.service.ts` — auto-syncs to localStorage |
| **Signal-based Inputs** | `highlight.directive.ts` — uses `input()` |
| **NgRx SignalStore** | `pantry.store.ts` — `withState`, `withComputed`, `withMethods` |
| **Reactive Forms** | `pantry.component.ts`, `profile.component.ts` |
| **HTTP Client** | `ai-recipe.service.ts` — POST to Claude API |
| **Functional Interceptors** | `auth.interceptor.ts`, `loading.interceptor.ts`, `error.interceptor.ts` |
| **Functional Guards** | `auth.guard.ts` — `CanActivateFn` |
| **Functional Resolvers** | `pantry.resolver.ts` — `ResolveFn` |
| **Lazy Loading** | `app.routes.ts` — `loadComponent()` on all routes |
| **Child Routes** | `/recipes/:id` nested under `/recipes` |
| **Route Params** | `recipe-detail.component.ts` — `ActivatedRoute.paramMap` |
| **View Transitions API** | `app.config.ts` — `withViewTransitions()` |
| **Custom Pipes** | `freshness.pipe.ts`, `unit-format.pipe.ts`, `time-ago.pipe.ts` |
| **Custom Directives** | `highlight.directive.ts`, `auto-focus.directive.ts`, `click-outside.directive.ts` |
| **Angular Animations** | `toast.component.ts` — enter/leave animations |
| **@for / @if / @switch** | All templates — new Angular 17+ control flow |
| **inject()** | All services/components — modern DI pattern |
| **RouterLinkActive** | `sidebar.component.ts` |
| **Async Pipe** | `recipes.component.ts` — auto-unsubscribe |
| **FormBuilder** | `pantry.component.ts`, `profile.component.ts` |
| **Environment Files** | `environments/` — dev vs production config |

---

## 🛠️ Tech Stack

```
Angular 19       — Framework (standalone, signals, new control flow)
Tailwind CSS v4  — Utility-first CSS with CSS-first config
NgRx Signals     — Feature-level state management
Angular Animations — Route & component animations
Claude API       — AI recipe generation (claude-opus-4-6 model)
TypeScript 5.x   — Full type safety
```

---

## 📁 Project Structure

```
pantry-chef/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts              ← CanActivateFn
│   │   │   ├── interceptors/
│   │   │   │   ├── auth.interceptor.ts        ← Attach Bearer token
│   │   │   │   ├── loading.interceptor.ts     ← Global loading state
│   │   │   │   └── error.interceptor.ts       ← Toast error handling
│   │   │   └── services/
│   │   │       ├── auth.service.ts            ← Signal-based auth
│   │   │       ├── loading.service.ts         ← Reference-counted loading
│   │   │       ├── toast.service.ts           ← Notification signals
│   │   │       └── ai-recipe.service.ts       ← Claude API client
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── sidebar/                   ← RouterLinkActive nav
│   │   │   │   └── toast/                     ← Animated notifications
│   │   │   ├── directives/
│   │   │   │   ├── highlight.directive.ts     ← HostListener hover effect
│   │   │   │   ├── auto-focus.directive.ts    ← ElementRef AfterViewInit
│   │   │   │   └── click-outside.directive.ts ← Document-level events
│   │   │   └── pipes/
│   │   │       ├── freshness.pipe.ts          ← Date → freshness label
│   │   │       ├── unit-format.pipe.ts        ← qty + unit formatting
│   │   │       └── time-ago.pipe.ts           ← Relative timestamps
│   │   ├── store/
│   │   │   └── pantry.store.ts               ← NgRx SignalStore
│   │   ├── features/
│   │   │   ├── auth/auth.component.ts         ← Login page
│   │   │   ├── pantry/                        ← My Pantry feature
│   │   │   │   ├── pantry.component.ts/html/scss
│   │   │   │   └── pantry.resolver.ts
│   │   │   ├── recipes/                       ← AI Recipe Generator
│   │   │   │   ├── recipes.component.ts/html/scss
│   │   │   │   └── components/recipe-detail/
│   │   │   ├── meal-planner/                  ← Weekly planner
│   │   │   ├── grocery-list/                  ← Shopping list
│   │   │   └── profile/                       ← User preferences
│   │   ├── app.component.ts                   ← Root shell
│   │   ├── app.config.ts                      ← Global providers
│   │   └── app.routes.ts                      ← Lazy-loaded routes
│   ├── environments/
│   │   ├── environment.ts                     ← Dev config
│   │   └── environment.production.ts          ← Prod config
│   ├── styles.scss                            ← Global design tokens + Tailwind
│   └── index.html                             ← Google Fonts loaded here
├── tailwind.config.js
├── angular.json
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started (Step-by-Step)

### Prerequisites

Install these before starting:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | v20+ | [nodejs.org](https://nodejs.org) |
| npm | v10+ | Comes with Node |
| Git | any | [git-scm.com](https://git-scm.com) |
| VS Code | latest | [code.visualstudio.com](https://code.visualstudio.com) |

### Step 1 — Clone & Install

```bash
# If you received a ZIP, extract it. Otherwise clone:
cd ~/Projects
git clone https://github.com/YOUR_USERNAME/pantry-chef.git
cd pantry-chef

# Install all dependencies
npm install
```

### Step 2 — Add Your Claude API Key

Open `src/environments/environment.ts` and replace the placeholder:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://api.anthropic.com/v1',
  anthropicKey: 'sk-ant-YOUR_REAL_KEY_HERE',  // ← Get from console.anthropic.com
};
```

> ⚠️ **Never commit your real API key.** Add `environment.ts` to `.gitignore` for the key field,
> or use `ANTHROPIC_API_KEY` as an environment variable in production.

### Step 3 — Run Locally

```bash
npm start
# or
ng serve --open
```

Open your browser at **http://localhost:4200**

Login with any email/password (demo mode — no real auth required).

### Step 4 — VS Code Extensions (Recommended)

Install these from the VS Code Extensions panel:

```
Angular Language Service    — IntelliSense for templates
ESLint                      — Linting
Tailwind CSS IntelliSense   — Autocomplete for Tailwind classes
Angular Files               — File generators
Error Lens                  — Inline error display
GitLens                     — Git history in editor
```

---

## 📤 Push to GitHub (Step-by-Step)

### Step 1 — Create GitHub Repo

1. Go to **github.com/new**
2. Name it `pantry-chef`
3. Select **Public** or Private
4. **Do NOT** initialize with README (you already have one)
5. Click **Create repository**

### Step 2 — Initialize Git & Push

```bash
# From inside your pantry-chef folder:
git init
git add .
git commit -m "feat: initial PantryChef app — Angular 19 + Tailwind + Claude AI"

# Replace YOUR_USERNAME with your GitHub username:
git remote add origin https://github.com/YOUR_USERNAME/pantry-chef.git
git branch -M main
git push -u origin main
```

### Step 3 — Verify on GitHub

Your repo should show all files. The README.md will render automatically on the repo homepage.

---

## 🏗️ Build for Production

```bash
ng build --configuration production
```

Output is in the `dist/pantry-chef/browser/` folder.
Deploy to **Vercel**, **Netlify**, or **Firebase Hosting**:

```bash
# Vercel (one command after npm install -g vercel)
vercel deploy dist/pantry-chef/browser

# Netlify
netlify deploy --prod --dir dist/pantry-chef/browser
```

---

## 🧪 Running Tests

```bash
ng test           # Unit tests (Karma/Jasmine)
ng e2e            # End-to-end tests (Playwright)
npm run lint      # ESLint
```

---

## 🛣️ What's Next (Phase 2 Ideas)

- [ ] Real user authentication (Supabase / Firebase Auth)
- [ ] Persistent pantry storage (Firestore / Supabase DB)
- [ ] CDK Drag & Drop for meal planner
- [ ] Camera ingredient scanning (ML Kit / OpenAI Vision)
- [ ] Recipe favorites & rating system
- [ ] Nutrition goal tracking
- [ ] PWA (offline mode with Service Worker)
- [ ] Dark mode toggle
- [ ] i18n (multiple language support)

---

## 📄 License

MIT — free to use, fork, and build upon.

---

*Built with ❤️ using Angular 19, Tailwind CSS, and Claude AI*
