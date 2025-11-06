// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCsNN7EGk6YE1o07qXzTu5eareJJHWsEmU",
  authDomain: "sistem-nilai-mahasiswa.firebaseapp.com",
  projectId: "sistem-nilai-mahasiswa",
  storageBucket: "sistem-nilai-mahasiswa.firebasestorage.app",
  messagingSenderId: "762211816671",
  appId: "1:762211816671:web:d40123c9eb7e9135fcc56a",
  measurementId: "G-XCEZDY4BTD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, analytics };