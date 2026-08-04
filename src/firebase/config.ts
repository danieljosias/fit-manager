// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyV84Iea1D-gukmuAUuWCVGn7aURQAcLI",
  authDomain: "fit-manager-2026.firebaseapp.com",
  projectId: "fit-manager-2026",
  storageBucket: "fit-manager-2026.firebasestorage.app",
  messagingSenderId: "534515838827",
  appId: "1:534515838827:web:e2fa8ce9d6241d4931e62e",
  measurementId: "G-QM98PDXS2B"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);