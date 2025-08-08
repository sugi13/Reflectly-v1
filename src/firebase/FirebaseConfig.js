import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyAca3ZWyORRaLPlBllpTMSB9z0rc1LlIkQ",
  authDomain: "reflectly-a7017.firebaseapp.com",
  projectId: "reflectly-a7017",
  storageBucket: "reflectly-a7017.firebasestorage.app",
  messagingSenderId: "117439302766",
  appId: "1:117439302766:web:360f8929197bd00854ea7f",
  measurementId: "G-7Z14X0NBMC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const DB = getFirestore(app);
