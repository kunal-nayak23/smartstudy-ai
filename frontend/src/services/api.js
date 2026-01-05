// API wrapper for frontend to call backend endpoints
// Exports named functions used by UI components: postAIPlan, postAIQuiz, postAINotes, postProgress, getProgress

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

async function postJSON(path, token, payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BACKEND}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export async function postAIPlan(token, payload) {
  return postJSON(
    '/api/ai/plan', token, payload);
}

export async function postAIQuiz(token, payload) {
  return postJSON('/api/ai/quiz', token, payload);
}

export async function postAINotes(token, payload) {
  return postJSON('/api/ai/notes', token, payload);
}

export async function postProgress(token, payload) {
  return postJSON('/api/progress', token, payload);
}

export async function getProgress(token) {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BACKEND}/api/progress`, { headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to fetch progress');
  return data;
}

