
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Note: These would normally come from your Firebase Console
// Using process.env.API_KEY or other placeholders as per project setup
const firebaseConfig = {
  apiKey: process.env.API_KEY || "AIzaSy-PLACEHOLDER",
  authDomain: "shiftflow-gol.firebaseapp.com",
  projectId: "shiftflow-gol",
  storageBucket: "shiftflow-gol.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefghijk"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
