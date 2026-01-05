// Initialize Firebase Admin SDK for server-side operations
const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

let credentialSource = 'unknown';

function initFirebaseAdmin() {
  if (admin.apps.length) return admin.app();

  // Support two deployment patterns:
  // 1) GOOGLE_APPLICATION_CREDENTIALS path to service account JSON file
  // 2) GOOGLE_SERVICE_ACCOUNT_BASE64 - base64-encoded JSON (helpful for Heroku/Render env)
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const keyBase64 = process.env.GOOGLE_SERVICE_ACCOUNT_BASE64;

  if (keyBase64) {
    // Decode and write to a temporary file
    const decoded = Buffer.from(keyBase64, 'base64').toString('utf-8');
    const outPath = path.join(__dirname, '..', 'serviceAccountFromEnv.json');
    fs.writeFileSync(outPath, decoded);
    admin.initializeApp({
      credential: admin.credential.cert(require(outPath)),
    });
    credentialSource = 'base64';
    console.log('Firebase Admin initialized from base64 env');
    return admin.app();
  }

  if (keyPath && fs.existsSync(keyPath)) {
    admin.initializeApp({
      credential: admin.credential.cert(require(keyPath)),
    });
    credentialSource = 'file';
    console.log('Firebase Admin initialized from GOOGLE_APPLICATION_CREDENTIALS');
    return admin.app();
  }

  // Fallback to applicationDefault (useful for local dev with gcloud auth)
  credentialSource = 'applicationDefault';
  console.warn('Google service account key not found. Using applicationDefault credentials. For production, set GOOGLE_SERVICE_ACCOUNT_BASE64 or GOOGLE_APPLICATION_CREDENTIALS.');
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });

  console.log('Firebase Admin initialized (applicationDefault)');
  return admin.app();
}

function getCredentialSource() {
  return credentialSource;
}

module.exports = { initFirebaseAdmin, admin, getCredentialSource };
