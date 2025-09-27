import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- This is the crucial import

// Your corrected web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDP5QnS_D9x-qHzpL0IS25MpngvNRJRDQU",
  authDomain: "peermeet-210503.firebaseapp.com",
  projectId: "peermeet-210503",
  storageBucket: "peermeet-210503.firebasestorage.app",
  messagingSenderId: "341903735759",
  appId: "1:341903735759:web:8e4d3afbce583b7ba9f0ba",
  measurementId: "G-NN344D9JLL"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Export the database object for use in components
export const db = getFirestore(app);