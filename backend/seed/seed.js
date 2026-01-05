/*
  Seed script to add sample users and demo progress data to Firestore
  Usage: set GOOGLE_APPLICATION_CREDENTIALS and run: node seed/seed.js
*/

require('dotenv').config();
const admin = require('firebase-admin');
const fs = require('fs');

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || !fs.existsSync(process.env.GOOGLE_APPLICATION_CREDENTIALS)) {
  console.error('Set GOOGLE_APPLICATION_CREDENTIALS to your service account JSON file path');
  process.exit(1);
}

admin.initializeApp({ credential: admin.credential.applicationDefault() });
const db = admin.firestore();

async function run() {
  console.log('Seeding demo data...');

  // Create (or get) a demo auth user
  const demoEmail = 'demo@example.com';
  const demoPassword = 'password123';
  let userRecord;
  try {
    userRecord = await admin.auth().getUserByEmail(demoEmail);
    console.log('Demo user exists:', userRecord.uid);
  } catch(e) {
    userRecord = await admin.auth().createUser({ email: demoEmail, password: demoPassword, displayName: 'Demo Student' });
    console.log('Created demo user:', userRecord.uid);
  }

  const userRef = db.collection('users').doc(userRecord.uid);
  await userRef.set({ displayName: 'Demo Student', email: demoEmail }, { merge: true });

  const progressRef = userRef.collection('progress');
  await progressRef.add({ type: 'topic', topic: 'Algebra - Quadratic Equations', timestamp: admin.firestore.FieldValue.serverTimestamp() });
  await progressRef.add({ type: 'quiz', topic: 'Photosynthesis', score: 80, timestamp: admin.firestore.FieldValue.serverTimestamp() });

  console.log('Seed complete. You can log in using', demoEmail, '/', demoPassword);
}

run().catch(err => console.error(err));
