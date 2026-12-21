// Firebase Cloud Database Configuration for Plate2Purpose
// To enable Cloud Firestore across multiple devices:
// 1. Go to https://console.firebase.google.com/
// 2. Create a free project (e.g. "plate2purpose")
// 3. Enable "Cloud Firestore" in Test Mode
// 4. Copy your web app config into your .env file

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ""
};

export const isCloudConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

