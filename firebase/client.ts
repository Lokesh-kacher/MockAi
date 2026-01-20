
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore} from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyA082C0KWZ9FKQRqCct2EVW7Wvh5-xHoxs",
  authDomain: "mockmate-a4e9f.firebaseapp.com",
  projectId: "mockmate-a4e9f",
  storageBucket: "mockmate-a4e9f.firebasestorage.app",
  messagingSenderId: "624720835780",
  appId: "1:624720835780:web:a43eb29107a9c4705c8591",
  measurementId: "G-X03865FTDB"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) :getApp();

export const auth = getAuth(app);
export const db = getFirestore(app)




