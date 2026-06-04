import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Helper to check if Firebase is configured
const getFirebaseConfig = () => {
  // 1. Try env variables
  const envConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  };

  if (envConfig.apiKey && envConfig.projectId) {
    return envConfig;
  }

  // 2. Try LocalStorage config (saved from settings panel in app)
  try {
    const savedConfig = localStorage.getItem('shrija_firebase_config');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      if (parsed.apiKey && parsed.projectId) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Failed to read Firebase config from localStorage", e);
  }

  return null;
};

const config = getFirebaseConfig();

let app = null;
let auth = null;
let db = null;
let storage = null;
let isFirebaseActive = false;

if (config) {
  try {
    const apps = getApps();
    if (apps.length === 0) {
      app = initializeApp(config);
    } else {
      app = apps[0];
    }
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
    isFirebaseActive = true;
    console.log("Firebase initialized successfully.");
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.log("No Firebase config detected. Running in Local Mock mode.");
}

export { app, auth, db, storage, isFirebaseActive };
