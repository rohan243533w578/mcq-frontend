// src/firebase.js

// Import required Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ✅ Your Firebase configuration (copied from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyDCIkMZj0uaK_KBFA3Kb5y-CRIeKZf6Dew",
  authDomain: "awsonee-ef059.firebaseapp.com",
  projectId: "awsonee-ef059",
  storageBucket: "awsonee-ef059.appspot.com", // ✅ corrected here
  messagingSenderId: "483754475632",
  appId: "1:483754475632:web:dc5e902a54c7c7460af4b5",
  measurementId: "G-5M3MSDWDMQ"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication and export it
export const auth = getAuth(app);
