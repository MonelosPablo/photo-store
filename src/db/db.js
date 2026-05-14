import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBePcz2B6uFb5I-btZiegJHAkkLp-giuNg",
  authDomain: "photo-store-56f56.firebaseapp.com",
  projectId: "photo-store-56f56",
  storageBucket: "photo-store-56f56.firebasestorage.app",
  messagingSenderId: "463923701667",
  appId: "1:463923701667:web:f775f5311f215526861c16"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);