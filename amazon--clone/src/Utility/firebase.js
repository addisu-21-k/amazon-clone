
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2Icqf-7JDv6o1n5yMPax9NjQMNcHV-e8",
  authDomain: "clone-bf68b.firebaseapp.com",
  projectId: "clone-bf68b",
  storageBucket: "clone-bf68b.firebasestorage.app",
  messagingSenderId: "1065567599535",
  appId: "1:1065567599535:web:26d7f453714837f0f9cd5a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
