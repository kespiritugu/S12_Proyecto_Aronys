import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwkZk8HHjUuznXjX9vD1AXBSDOhYZ80pA",
  authDomain: "aronys-hotel-3c003.firebaseapp.com",
  projectId: "aronys-hotel-3c003",
  storageBucket: "aronys-hotel-3c003.firebasestorage.app",
  messagingSenderId: "318382202511",
  appId: "1:318382202511:web:161d2eb85d3faab4c81afa",
  measurementId: "G-Z1DXFVCP7V"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);