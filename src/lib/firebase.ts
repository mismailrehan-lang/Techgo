import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Fallback config if environment setup fails
const firebaseConfig = {
  apiKey: "placeholder",
  authDomain: "placeholder",
  projectId: "placeholder",
  storageBucket: "placeholder",
  messagingSenderId: "placeholder",
  appId: "placeholder"
};

// We will attempt to load the real config if it exists
let config = firebaseConfig;
try {
  // @ts-ignore - this file might not exist yet if provisioning fails
  import configData from '../../firebase-applet-config.json';
  config = configData;
} catch (e) {
  console.warn("Firebase config not found, using placeholders");
}

export const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
