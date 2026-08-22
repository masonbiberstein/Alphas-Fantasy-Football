// Firebase Web SDK setup (loaded from CDN so no npm build step or bundler
// is needed). This site runs entirely on the free Spark plan - Hosting,
// Firestore, and Authentication only. No Cloud Functions, no billing account.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCI2guZTrLMlT2QQQ_f6hoS2LlBQJnr4KE",
  authDomain: "alphas-fantasy-football.firebaseapp.com",
  projectId: "alphas-fantasy-football",
  storageBucket: "alphas-fantasy-football.firebasestorage.app",
  messagingSenderId: "363649445350",
  appId: "1:363649445350:web:b258a5acd0a2280a873a27",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);

// The one email allowed to sign in and use the Commissioner page. Firestore
// rules independently enforce this too (see firestore.rules) - this constant
// is just for the frontend to know who's "signed in as admin".
export const ADMIN_EMAIL = "masonbiberstein@gmail.com";
