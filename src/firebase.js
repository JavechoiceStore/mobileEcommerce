// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCnRpxuONo8-2pZkS9KE4oGxgrVs0HvKcs",
  authDomain: "mobilephonestore.firebaseapp.com",
  projectId: "mobilephonestore",
  storageBucket: "mobilephonestore.appspot.com",
  messagingSenderId: "856649759515",
  appId: "1:856649759515:web:fe2b491c5f6ccf2e5f71be",
  measurementId: "G-N4SNRLYDMQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);        // Firestore database
export const auth = getAuth(app);            // Firebase authentication
export const storage = getStorage(app);      // Firebase storage
export const analytics = getAnalytics(app);  // Firebase analytics (optional)