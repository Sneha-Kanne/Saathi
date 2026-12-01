# Saathi

**Saathi** is a modern, mobile-responsive **React + TypeScript** web application for emotional support and mood tracking.

Write in **English, Hindi, Telugu, or mixed/code-mixed language**. Saathi uses **Google Gemini** to produce structured emotional insight, and keeps your local journey **in your browser**. No custom backend server is included.

---

## Features

### Home (`/`)

- Write how you feel in any language.
- **Analyze Mood** (`analyzeMood` in `src/services/geminiService.ts`).
- Structured result (`AnalysisData` in `src/lib/types.ts`):
  - emotions: `happiness`, `sadness`, `anger`, `fear`
  - `psychological_signals`
  - `risk_level`: `low` / `medium` / `high`
  - `summary`
- Emotion pie chart, signals, AI summary, high-risk notice.
- **Save to Journey** (`src/lib/history.ts`).
- Loading, success, and error states.

### Dashboard (`/dashboard`)

- **Your Journey** history.
- **Happiness vs. Sadness Trend** (Recharts).
- Risk badge, date, content, summary.
- **Load Demo Data** (`src/lib/seedData.ts`).
- **Clear History**.
- Empty state when no entries.

### Local data

- Saved in **browser `localStorage`** under **`saathi_history`**.
- Corrupt JSON, non-array data, or invalid entries are ignored safely.
- `localStorage` read/write failures do not crash the app. However, `Home.tsx` ignores `saveHistory()`'s result, so a failed save can still show the success message and clear the current entry.
- **No authentication** and no custom backend sync.
- AI requests go to **Google Gemini**; your journal data otherwise stays local unless you send it to AI.

> **AI requires a valid `GEMINI_API_KEY`.** Without it, or with an invalid key, Gemini returns an error and the UI shows **“Failed to analyze. Please try again later.”**; all non-AI features still work.

---

## Tech Stack

- **React 19**
- **TypeScript**
- **Vite 6**
- **Tailwind CSS 4**
- **React Router 7**
- **Recharts**
- **Motion**
- **`@google/genai`** (Google Gemini API)
- **lucide-react**, **clsx**, **tailwind-merge**, **date-fns**
- **Node.js 20.19+ or 22.12+** and npm (use an active LTS release)

---

## Requirements

- **Node.js 20.19+ or 22.12+** (as required by the locked Vite React plugin)
- **npm**
- **Google Gemini API key** for AI mood analysis (`GEMINI_API_KEY`)

---

## Installation & Setup

### 1. Clone your existing repository

```bash
git clone https://github.com/Sneha-Kanne/Saathi
cd Saathi
```

If you prefer, `https://github.com/Sneha-Kanne/Saathi.git` also works.

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env`

Create a local `.env` in the project root. **Do not commit it.** `.gitignore` ignores `.env*`, while allowing `.env.example`. See `.env.example`.

```env
GEMINI_API_KEY=your_api_key_here
```

Use a **real** Gemini API key, not `your_api_key_here`. Vite loads `.env` (`loadEnv`) and injects `GEMINI_API_KEY` into the browser bundle. The key is publicly recoverable and must not be treated as a secret; no backend proxy is included. Do not commit the key, and restrict its use and quota before deploying the client.

### 4. Run

```bash
npm run dev
```

Dev server: **`http://localhost:3000`**.

---

## Project Structure

```text
Saathi/
├── src/
│   ├── components/
│   │   ├── AnalysisResult.tsx
│   │   ├── LayoutWrapper.tsx
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Dashboard.tsx
│   ├── services/
│   │   └── geminiService.ts
│   ├── lib/
│   │   ├── types.ts
│   │   ├── utils.ts
│   │   ├── history.ts
│   │   └── seedData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── metadata.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
```

---

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` (cross-platform) |

No automated test runner or test script is defined in `package.json`.

---

## Verify

```bash
npm run lint
npm run build
```

A local `.env` with a valid `GEMINI_API_KEY` is only needed to test AI analysis, not to type-check/build.

---

## GitHub Notes

- `.gitignore` protects `.env*`, `node_modules/`, `dist/`, `build/`, and allows `!.env.example`.
- Commit **`package-lock.json`**.
- Do **not** commit `.env`, `dist/`, `node_modules/`, logs, or secrets.
- Do not commit `GEMINI_API_KEY`. Because the key is bundled into client code, a CI secret does not keep it private in the deployed app; restrict it or add a server-side proxy before production.
- No backend service or extra server scripts are included.

---

## Future Enhancements

- Authentication
- Cloud-synced history (currently browser-local)
- Real-time chat
- User insights & analytics
- Improved mobile responsiveness

---

## Vision

Saathi is not just a project, it is an initiative to bridge the gap between technology and emotional well-being. The goal is to make support accessible, simple, and human-centered.
