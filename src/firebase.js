// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDHiphJByLOEzPSJ1JXel23hUT8VKR-_QM",
  authDomain: "proxya-2d823.firebaseapp.com",
  projectId: "proxya-2d823",
  storageBucket: "proxya-2d823.firebasestorage.app",
  messagingSenderId: "125129411213",
  appId: "1:125129411213:web:b8970cdd87f3f950e230c4",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); 
