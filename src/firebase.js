import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Ganti dengan konfigurasi dari Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCmTS4qFNmjojVGT9JiVe3QRm9XZYqvFLI",
  authDomain: "uas-pti-f3a58.firebaseapp.com",
  projectId: "uas-pti-f3a58",
  storageBucket: "uas-pti-f3a58.firebasestorage.app",
  messagingSenderId: "644589874205",
  appId: "1:644589874205:web:e639fa750bbc20d6732af4",
  measurementId: "G-W38R4HLSCN",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
