import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAU6sjkjK_gVMSodvwg_tcXWG-B9PxYpkQ",
  authDomain: "authentication-23f9c.firebaseapp.com",
  projectId: "authentication-23f9c",
  storageBucket: "authentication-23f9c.firebasestorage.app",
  messagingSenderId: "295397784604",
  appId: "1:295397784604:web:05312ccdd83ba4a1d2b3d9",
  measurementId: "G-E344CYR5LV",
};

// Initialize Firebase (avoid duplicate initialization)
const app: FirebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Analytics (only in browser and if supported)
export const getFirebaseAnalytics = async () => {
  if (typeof window !== "undefined" && (await isSupported())) {
    return getAnalytics(app);
  }
  return null;
};
