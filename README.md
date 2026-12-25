AI Voice Mock Interview

A web app for practicing technical interviews through voice or typed answers. Configure a session, work through questions, and review scores and feedback. Interview progress and completed reports are saved to the signed-in user's Supabase account when the database writer is configured.

 [Live demo](https://ai-voice-mock-interview-five.vercel.app)

## Project objective

Technical interview practice can be difficult to schedule, and candidates often lack structured feedback. This project provides a repeatable practice workflow with configurable topics, spoken questions, editable answers and a report for reviewing progress.

## Features

- Choose topics, difficulty and a question count for a practice session.
- Generate questions through an optional OpenAI-compatible chat provider or use a representative mock question bank.
- Listen to questions using browser speech synthesis or optional server-mediated Realtime voice.
- Answer by typing, browser speech recognition where supported, or optional recorded-audio transcription.
- Edit answers, skip questions, resume unfinished interviews and retry failed saves.
- Generate a saved mock report or request AI evaluation when a provider is configured.
- Review overall and per-question scores, feedback, strengths and improvement areas in report history.
- Switch between light and dark themes.

## Technology stack

| Area | Technology |
| --- | --- |
| Application | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4, PostCSS, global CSS, Lucide React icons |
| Database and accounts | Supabase Auth, PostgreSQL and Supabase client libraries |
| Voice | Browser Speech Synthesis, SpeechRecognition, MediaRecorder and optional OpenAI Realtime / `gpt-transcribe` |
| AI | Optional OpenAI-compatible chat completions provider; local mock question and evaluation logic |
| Tooling | npm, ESLint, Node.js test runner, tsx, Webpack production build |

## How it works

1. Sign up or log in, then select interview topics, difficulty and question count.
2. Start an interview. The question provider returns questions and records whether they came from AI or the mock bank.
3. Listen to each question if voice playback is available. Type an answer or use an available speech input option, then review and edit the text.
4. Save or move between questions. Skip unanswered questions or resume an unfinished interview later.
5. Finish the interview and choose **Generate Report** for a saved mock evaluation. Alternatively, choose AI evaluation when a provider is configured.
6. After a successful save, open the report or find it under Recent Interviews on the dashboard.

Mock scoring uses text checks such as answer length, key terms, examples and reasoning. It does not verify technical correctness. AI evaluation uses a four-dimension rubric for technical accuracy, relevance, depth and communication clarity. Skipped questions receive zero.

## Project structure

```text
src/
  app/                    Pages, layouts, dashboard and interview UI
    api/                  Interview, AI, voice and import route handlers
    auth/confirm/         Email confirmation callback
    interview/            Setup, interview room and results pages
  lib/
    ai/                   Provider adapters, request validation and labels
    data/                 Supabase interview and report data access
    supabase/             Supabase client and configuration modules
    voice/                Voice provider and browser integration helpers
    ...                   Session state, scoring and report utilities
  proxy.ts                Next.js request proxy
supabase/
  migrations/             Database migration files
  rollback/               Corresponding rollback files
public/                   Static assets
tests/                    Local automated tests
```

## Local setup

### Prerequisites

- Node.js 20.9 or newer and npm.
- A Supabase project for accounts, interview storage and saved reports.
- Optional AI or voice provider access only if you intend to use those services.

### Install and configure

```bash
npm ci
cp -n .env.example .env.local
```

For a new development project, use the Supabase setup guide in [SUPABASE_SETUP.md](SUPABASE_SETUP.md) and review the files in `supabase/migrations/`. The application needs the database schema and report-completion migration to save reports. Database setup must be completed by an authorized project administrator. For local email links, the Supabase Auth configuration must allow `http://localhost:3000/auth/confirm`.

Edit `.env.local` with the values for your development project. The following is an **example with placeholders**, not working credentials:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-server-only-key

# Optional AI chat provider
AI_BASE_URL=
AI_MODEL=
AI_API_KEY=

# Optional voice provider
VOICE_AI_ENABLED=false
OPENAI_API_KEY=
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key for the project. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side report writer configuration required for saved reports and legacy report imports. |
| `AI_BASE_URL`, `AI_MODEL` | Optional OpenAI-compatible API base URL and model name. The app appends `/chat/completions` to the base URL. |
| `AI_API_KEY` | Optional chat provider credential, required for hosted providers. |
| `VOICE_AI_ENABLED`, `OPENAI_API_KEY` | Optional switch and server credential for Realtime speech and transcription. |

The server also accepts `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` as alternatives for the public project settings. Leave optional providers disabled to avoid hosted AI requests. Hosted providers may charge for usage.

**Never commit real credentials, `.env.local` or other secret environment files.** Keep server-only credentials out of browser-visible variables and source code.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign up or log in to begin. If email confirmation is enabled, follow the link sent by Supabase before signing in.

## Production build

```bash
npm run build
npm run start
```

The build uses Webpack. Open [http://localhost:3000](http://localhost:3000) after the server starts.

## Checks

```bash
npm test
npm run lint
npx tsc --noEmit
```

The automated tests cover local validation, scoring, provider fallbacks, session helpers and report handling using stubs. They do not establish live Supabase persistence, microphone behavior or real provider availability. See [MANUAL_TEST_CHECKLIST.md](MANUAL_TEST_CHECKLIST.md) for browser checks.

## Deployment

The project is a Next.js application and can be hosted on Vercel. A deployment needs the same applicable environment settings, a prepared Supabase project and the production site's Auth URL and confirmation redirect configured for its HTTPS origin. Keep optional paid providers disabled unless their usage is intended. Run the build and checks before deploying.

## Limitations and future work

- Browser speech recognition and installed voices vary by browser and operating system. Typed answers remain available.
- Completed audio recordings may be retained in browser IndexedDB for retry when supported. Local storage availability varies, and audio is not saved in the application database.
- Mock evaluation is heuristic and cannot assess factual correctness. AI feedback can also contain mistakes.
- Saved reports require the server-side database writer and the corresponding database migration. A missing or incompatible configuration prevents report persistence.
- Provider requests can incur costs. Process-local request sharing does not guarantee a single provider call across multiple server instances.
- Future improvements could include broader browser testing, automated end-to-end coverage and more detailed progress analytics.

## Author

Project repository owner: [AditiSain1609](https://github.com/AditiSain1609).
