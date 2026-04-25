import { initializeApp } from "firebase/app"; 
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "chatting-7830e.firebaseapp.com",
  projectId: "chatting-7830e",
  storageBucket: "chatting-7830e.firebasestorage.app",
  messagingSenderId: "385430893732",
  appId: "1:385430893732:web:ea45240ee012a630256231"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();
// const storage = getStorage();