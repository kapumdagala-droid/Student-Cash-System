// src/firebase/config.js
// ⚠️  REPLACE with your own Firebase project config
// Get this from: Firebase Console → Project Settings → Your Apps → SDK setup

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAkVJqTkw2v1g1Jg_3YqHnBx19RlAcGXNc",
  authDomain: "student-cash-system.firebaseapp.com",
  projectId: "student-cash-system",
  storageBucket: "student-cash-system.firebasestorage.app",
  messagingSenderId: "558662202985",
  appId: "1:558662202985:web:3a99a8493aa790bb2514f8",
  measurementId: "G-NSS1GEG83Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Enable offline persistence (bonus feature)
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn('Offline persistence unavailable: multiple tabs open');
  } else if (err.code === 'unimplemented') {
    console.warn('Offline persistence not supported in this browser');
  }
});

export default app;
