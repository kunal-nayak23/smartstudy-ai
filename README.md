# SmartStudy AI

Full-stack EdTech hackathon app: personalized study planner, AI-generated quizzes and notes, progress tracking.

Stack
- Frontend: React + Vite + Tailwind
- Backend: Node.js + Express
- Database: Firebase Firestore
- Auth: Firebase email/password
- AI: Gemini API (external service) — configure GEMINI_API_KEY

Quick start

1. Backend
   - cd backend
   - copy `.env.example` to `.env` and set `GOOGLE_APPLICATION_CREDENTIALS` to your service account JSON path and set `GEMINI_API_KEY`
   - npm install
   - npm run dev
   - Optional: seed demo data with `npm run seed` (requires valid service account)

2. Frontend
   - cd frontend
   - Configure Firebase Web App credentials for the frontend (do NOT use backend or Gemini keys):
     - For local development, add a runtime config in `frontend/index.html` by setting `window.__FIREBASE_CONFIG__` (example provided in the file)
     - Alternatively, configure your hosting provider to inject runtime env into `window.__FIREBASE_CONFIG__` before the bundle loads.
   - npm install
   - npm run dev

Note: The frontend intentionally does not read Firebase client config from build-time env (import.meta.env) to avoid leaking or mixing backend keys. If Firebase is not configured, the app will still render and the auth features will be disabled with clear console warnings.

Demo user and quick demo
- Use the seed script to create a demo user (`demo_user_001`). This is only for local demos; in production, create real accounts via the signup page.
- Use the "Use sample" button in the study planner to load a demo-week plan.


Notes
- Backend uses Firebase Admin SDK to verify ID tokens and store user progress.
- Gemini helper (`backend/lib/gemini.js`) includes a placeholder endpoint; replace with your provider's actual endpoint/format and ensure the `GEMINI_API_KEY` env var is set.
- A seed script (`backend/seed/seed.js`) will add demo data into Firestore when run with appropriate credentials.

Firestore schema (suggested)
- users (collection)
  - {uid} (doc)
    - displayName, email
    - subjects (subcollection) -> subject docs
    - progress (subcollection) -> { type: 'topic'|'quiz', topic, score?, timestamp }

Security
- For production deploy, use proper CORS origin settings and lock down Firestore rules to authenticated users only.

Deployment

Recommended one-click deploy options (templates & instructions):

1) Frontend → Vercel (static)
- Add the project to Vercel and set the build command to `npm run build` and `dist` as the output directory (`frontend/dist`).
- Set Environment Variables in Vercel: `VITE_BACKEND_URL` → URL of your backend deployment.
- Optional: add `frontend/vercel.json` to provide rewrites to your backend. Replace `<BACKEND_URL>` with your deployed backend.

2) Backend → Render (recommended for simplicity)
- Use the included `render.yaml` (root) to create two services (backend and frontend) via Render's GitHub import.
- Ensure the following env vars are set on Render for the backend:
  - `GEMINI_API_KEY` (required)
  - `GOOGLE_SERVICE_ACCOUNT_BASE64` (recommended) — set this to your base64-encoded Firebase service account JSON.
  - `FIREBASE_PROJECT_ID`

3) Backend → Heroku (one-click)
- Add an `app.json` and `Procfile` in the `backend/` directory. The `app.json` contains environment variable declarations and is a template for the Heroku "Deploy to Heroku" button.
- For the service account use `GOOGLE_SERVICE_ACCOUNT_BASE64` (base64 of service account JSON) and decode it in `backend/lib/firebaseAdmin.js` (already supported).

4) Docker (any provider)
- A `backend/Dockerfile` is included for container-based deployments.

Notes & security
- Never store service account JSON directly in repo. Use `GOOGLE_SERVICE_ACCOUNT_BASE64` or `GOOGLE_APPLICATION_CREDENTIALS` pointing to a secure file path on the host.
- Replace placeholders such as `<GITHUB_REPO>` or `<BACKEND_URL>` before creating deploy buttons.

Example env vars summary:
- Backend (required): `GEMINI_API_KEY`, `GOOGLE_SERVICE_ACCOUNT_BASE64` or `GOOGLE_APPLICATION_CREDENTIALS`, `FIREBASE_PROJECT_ID`
- Frontend: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_BACKEND_URL`

This project is hackathon-ready; adapt and extend AI prompts, error handling, and UI for better UX and safety.