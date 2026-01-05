require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { initFirebaseAdmin, getCredentialSource } = require('./lib/firebaseAdmin');

const aiRoutes = require('./routes/ai');
const progressRoutes = require('./routes/progress');

/* ---------------- CREATE APP FIRST ---------------- */
const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- FIREBASE INIT ---------------- */
initFirebaseAdmin();

/* ---------------- ROUTES ---------------- */
app.use('/api/ai', aiRoutes);
app.use('/api/progress', progressRoutes);

/* ---------------- HEALTH CHECK (MOVE HERE) ---------------- */
app.get('/health', async (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    firebaseCredential: getCredentialSource(),
    firestoreOk: true
  });
});

/* ---------------- START SERVER ---------------- */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
