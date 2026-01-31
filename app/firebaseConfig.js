// app/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCFxYqPJr2ktUIYhgxxR_FuSJarE4V7E4s",
  authDomain: "thefinalcommit-518cc.firebaseapp.com",
  projectId: "thefinalcommit-518cc",
  storageBucket: "thefinalcommit-518cc.firebasestorage.app",
  messagingSenderId: "925554225743",
  appId: "1:925554225743:web:ebdb2a79c231635647b03a",
  measurementId: "G-CYB3CY0SYW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the tools we need for Login
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();