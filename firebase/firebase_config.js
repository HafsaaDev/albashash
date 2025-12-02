// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmVgkZceKYn5TwASo-tfGK-MIfLCL0yvM",
  authDomain: "al-bashash-bureau-exchange.firebaseapp.com",
  projectId: "al-bashash-bureau-exchange",
  storageBucket: "al-bashash-bureau-exchange.firebasestorage.app",
  messagingSenderId: "265873573693",
  appId: "1:265873573693:web:5a5d9714bdbe51c0a12754"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore instance
export const db = getFirestore(app);