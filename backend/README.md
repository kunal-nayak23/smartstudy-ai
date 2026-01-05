# Backend (SmartStudy AI)

Files of interest:
- `server.js` - Express server
- `routes/ai.js` - AI endpoints for planner, quiz, notes
- `routes/progress.js` - protected progress endpoints
- `lib/gemini.js` - helper to call Gemini API (placeholder, replace with real endpoint and formatting)
- `lib/firebaseAdmin.js` - initializes Firebase Admin SDK
- `seed/seed.js` - seed script for demo data and demo user

Environment
- Set `GOOGLE_APPLICATION_CREDENTIALS` to your Firebase service account JSON file path.
- Set `GEMINI_API_KEY` with your Gemini API key.
- Example: copy `.env.example` to `.env` and fill values.

Run locally
- npm install
- npm run dev

Seed demo
- npm run seed

Security note
- Replace the placeholder Gemini call in `lib/gemini.js` with your official vendor's SDK or HTTP contract. Remove any sensitive keys from repo.
