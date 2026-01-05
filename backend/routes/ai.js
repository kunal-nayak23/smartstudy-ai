const express = require('express');
const router = express.Router();
const { callGemini, generatePlanPrompt, generateQuizPrompt, generateNotesPrompt, validatePlan, validateQuiz, validateNotes } = require('../lib/gemini');

// POST /api/ai/plan
// Body: { subject, difficulty, hoursPerDay, audience?, learningGoals?, constraints? }
router.post('/plan', async (req, res) => {
  const { subject, difficulty, hoursPerDay, audience, learningGoals, constraints } = req.body;
  if (!subject || !difficulty || !hoursPerDay) return res.status(400).json({ error: 'Missing fields' });

  const prompt = generatePlanPrompt({ subject, audience, difficulty, hoursPerDay, learningGoals, constraints });

  try {
    const text = await callGemini(prompt, { maxTokens: 800, temperature: 0.15 });
    try {
      const parsed = typeof text === 'string' ? JSON.parse(text) : text;
      const valid = validatePlan(parsed);
      return res.json({ plan: parsed, valid });
    } catch (e) {
      return res.json({ plan: text, valid: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI generation failed' });
  }
});

// POST /api/ai/quiz
// Body: { topic, numQuestions }
router.post('/quiz', async (req, res) => {
  const { topic, numQuestions = 5 } = req.body;
  if (!topic) return res.status(400).json({ error: 'Missing topic' });

  const prompt = generateQuizPrompt({ topic, numQuestions });

  try {
    const text = await callGemini(prompt, { maxTokens: 900, temperature: 0.25 });
    try {
      const parsed = typeof text === 'string' ? JSON.parse(text) : text;
      const valid = validateQuiz(parsed, numQuestions);
      return res.json({ quiz: parsed, valid });
    } catch (e) {
      return res.json({ quiz: text, valid: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI generation failed' });
  }
});

// POST /api/ai/notes
// Body: { topic, audience? }
router.post('/notes', async (req, res) => {
  const { topic, audience } = req.body;
  if (!topic) return res.status(400).json({ error: 'Missing topic' });

  const prompt = generateNotesPrompt({ topic, audience });

  try {
    const text = await callGemini(prompt, { maxTokens: 300, temperature: 0.1 });
    try {
      const parsed = typeof text === 'string' ? JSON.parse(text) : text;
      const valid = validateNotes(parsed);
      return res.json({ notes: parsed, valid });
    } catch (e) {
      return res.json({ notes: text, valid: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI generation failed' });
  }
});

module.exports = router;
