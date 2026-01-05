const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const { verifyToken } = require('../middleware/auth');

// POST /api/progress
// Body: { type: 'topic'|'quiz', topic, score? }
router.post('/', verifyToken, async (req, res) => {
  const { type, topic, score } = req.body;
  if (!type || !topic) return res.status(400).json({ error: 'Missing fields' });

  const uid = req.user.uid;
  const db = admin.firestore();
  const ref = db.collection('users').doc(uid).collection('progress');

  const payload = {
    type,
    topic,
    score: score || null,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  };

  try {
    const docRef = await ref.add(payload);
    res.json({ id: docRef.id, ...payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to store progress' });
  }
});

// GET /api/progress
router.get('/', verifyToken, async (req, res) => {
  const uid = req.user.uid;
  const db = admin.firestore();
  try {
    const snapshot = await db.collection('users').doc(uid).collection('progress').orderBy('timestamp', 'desc').limit(100).get();
    const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ progress: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

module.exports = router;
