// Middleware to verify Firebase ID Token sent as Authorization: Bearer <idToken>
const admin = require('firebase-admin');

async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer (.*)$/);
  if (!match) return res.status(401).json({ error: 'Missing or malformed Authorization header' });

  const idToken = match[1];
  try {
    const decoded = await admin.auth().verifyIdToken(idToken);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('Token verification failed', err);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = { verifyToken };
