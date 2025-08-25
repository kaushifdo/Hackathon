// app/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCAugKVbEsDLCer34SK-CtXicTe7yfbIb4",
  authDomain: "trackify-b15d5.firebaseapp.com",
  projectId: "trackify-b15d5",
  storageBucket: "trackify-b15d5.appspot.com",
  messagingSenderId: "751579805046",
  appId: "1:751579805046:web:fdb6e71d1cb672c7657657",
  measurementId: "G-28X3Y8GE4Z",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);        // For authentication
export const db = getFirestore(app);     // For Firestore database
export const storage = getStorage(app);  // For Storage
export default app;