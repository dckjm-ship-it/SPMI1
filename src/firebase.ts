import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdQOaiOco63_HwYtyNa2pys3m2uUoZgcE",
  authDomain: "spmi-93660.firebaseapp.com",
  projectId: "spmi-93660",
  storageBucket: "spmi-93660.firebasestorage.app",
  messagingSenderId: "786812643500",
  appId: "1:786812643500:web:fb94766a185f6fb40fd709",
  measurementId: "G-HF83RTEMGC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };