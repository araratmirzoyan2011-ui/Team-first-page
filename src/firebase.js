// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDDhpJBi08fd3dHi9EUfyBfpvoUCn6KWVE",
  authDomain: "team-7bf32.firebaseapp.com",
  projectId: "team-7bf32",
  storageBucket: "team-7bf32.firebasestorage.app",
  messagingSenderId: "218407869269",
  appId: "1:218407869269:web:ce31ead062389d6bd92ddc",
  measurementId: "G-JWFJ94RZ38"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);