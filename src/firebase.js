
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBABoYc_K__Sd8JcdxHCLNS_KfmL6ypc",
  authDomain: "hashika-holidays-e29be.firebaseapp.com",
  projectId: "hashika-holidays-e29be",
  storageBucket: "hashika-holidays-e29be.firebasestorage.app",
  messagingSenderId: "632248494746",
  appId: "1:632248494746:web:8fbad786f300d7ab970d23"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
