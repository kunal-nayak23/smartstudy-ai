# SmartStudy AI — Hackathon Notes

Purpose: Build a minimal end-to-end demo that showcases AI-powered study planner, quiz & notes generator, and progress tracking.

Important endpoints
- GET / -> Health check
- POST /api/ai/plan -> { subject, difficulty, hoursPerDay }
- POST /api/ai/quiz -> { topic, numQuestions }
- POST /api/ai/notes -> { topic }
- POST /api/progress -> Protected: { type, topic, score? }
- GET /api/progress -> Protected: list progress

Env variables
- Backend: GOOGLE_APPLICATION_CREDENTIALS (service account path), GEMINI_API_KEY, PORT
- Frontend: VITE_FIREBASE_* (client config), VITE_BACKEND_URL

Demo flow
1. Run backend with service account and GEMINI_API_KEY set.
2. Run frontend with client Firebase config. For local dev, add your Firebase Web App config to `frontend/index.html` using `window.__FIREBASE_CONFIG__` (example provided in file). Do NOT use backend or Gemini keys here.
3. Sign up or use the seeded user (demo@example.com / password123).
4. Try Study Planner -> use sample or generate with AI
5. Generate Quiz/Notes and submit to store progress
6. Check Progress panel

Security & next steps
- Replace Gemini placeholder with official SDK/endpoint and add content-safety checks
- Production: enforce stricter CORS, rate-limiting, authentication validation, and deployment secrets

Good luck and feel free to iterate on prompts and UX for hackathon delivery!
