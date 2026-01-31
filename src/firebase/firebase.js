// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { collection, getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCpWCQ9D_uOHQzKBMz5qrEWxYPiC94wFoU",
  authDomain: "the-muse-222f1.firebaseapp.com",
  projectId: "the-muse-222f1",
  storageBucket: "the-muse-222f1.firebasestorage.app",
  messagingSenderId: "173979000908",
  appId: "1:173979000908:web:6bb702cba20a0b889894e9",
  measurementId: "G-DLKD13XY6E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export const museCollection = collection(db, "muses")

