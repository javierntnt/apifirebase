import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyAJg2ifdtuA-Bx0lhf0GI2GQgdO3IFlZG8",
  authDomain: "apidigimon-d0cfb.firebaseapp.com",
  projectId: "apidigimon-d0cfb",
  storageBucket: "apidigimon-d0cfb.firebasestorage.app",
  messagingSenderId: "758756931764",
  appId: "1:758756931764:web:94abdbb2958bea835fffe1"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };