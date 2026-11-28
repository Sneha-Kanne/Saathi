# Saathi

Saathi is a multilingual journaling and self-reflection web app. Users can write in English, Hindi, Telugu, or mixed language and receive an AI-generated reflection on the emotions expressed in their entry.

Saathi is **not a medical or mental-health diagnostic tool**. Its AI-generated emotion scores and language cues are approximate text interpretations and must not be treated as clinical measurements or professional advice.

## Features

- Journal entries in English, Hindi, Telugu, and mixed expressions
- AI-generated emotion reflection and summary
- Optional local journal history and trend chart
- Demo entries for exploring the dashboard
- Responsive React interface

## Tech stack

- React 19, TypeScript, Vite, Tailwind CSS
- Express server for the private AI API
- Google Gemini via `@google/genai`
- Browser localStorage for journal history

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Add your Gemini API key to the server-only `GEMINI_API_KEY` variable.
4. Start the app with `npm run dev`.

For production, run `npm run build` and then `npm start` to serve the frontend and `/api/analyze` through Express on a Node.js host. The repository also includes `api/analyze.ts` for Vercel's serverless-function routing, so the existing Vercel deployment can serve the private AI endpoint when `GEMINI_API_KEY` is configured in Vercel's server environment.

## Privacy

The Gemini API key is read only by the server and is never embedded in the browser bundle. Journal entries are saved in the current browser's localStorage when the user chooses Save; they are not synced between devices or protected by an account. Anyone with access to the same browser profile may be able to view them. Avoid entering identifying or highly sensitive information. Clearing browser site data removes locally stored entries.

## Demo data

The Dashboard's Load Demo Data action adds sample entries. Repeated clicks do not duplicate the same sample records.

## Verification

Run `npm run lint` and `npm run build`. GitHub Actions runs both checks for pushes to the maintenance branch and pull requests.
