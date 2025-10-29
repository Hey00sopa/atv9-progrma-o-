// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDN9IQjdEw8fw6JgM0IV4C_tduCK3Kxfmc",
  authDomain: "projetoatv9.firebaseapp.com",
  projectId: "projetoatv9",
  storageBucket: "projetoatv9.firebasestorage.app",
  messagingSenderId: "174303534685",
  appId: "1:174303534685:web:4c4fd19efc3270f83977b4",
  measurementId: "G-6LFQHFKBWX",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { auth, analytics };
