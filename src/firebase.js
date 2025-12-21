import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 TEK VE DOĞRU FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyDMiKWJr-CzUTOMOEpJyU1XgVnIV08BK5c",
  authDomain: "admin-panel-1a284.firebaseapp.com",
  projectId: "admin-panel-1a284",
  storageBucket: "admin-panel-1a284.appspot.com",
  messagingSenderId: "55231456758",
  appId: "1:55231456758:web:1a872d7c9f1bc3d931d3d7",
};

// 🔥 TEK APP INSTANCE
const app = initializeApp(firebaseConfig);

// 🔥 TEK AUTH VE DB
export const auth = getAuth(app);
export const db = getFirestore(app);
