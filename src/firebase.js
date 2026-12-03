import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCq_AgnHkHozDaVVcaym3MVydrSGJsIOcw",
    authDomain: "um6p-events-e2a18.firebaseapp.com",
    projectId: "um6p-events-e2a18",
    storageBucket: "um6p-events-e2a18.firebasestorage.app",
    messagingSenderId: "1091251391171",
    appId: "1:1091251391171:web:f6b1ab46768c962213f076",
    measurementId: "G-2777M6VYNV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);