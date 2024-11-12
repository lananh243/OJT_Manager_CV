// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getStorage}  from  "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCVhb-YOolpRA1Bj44hSgMaEFicT0_x7dQ",
  authDomain: "m26-project-24752.firebaseapp.com",
  projectId: "m26-project-24752",
  storageBucket: "m26-project-24752.appspot.com",
  messagingSenderId: "653404873102",
  appId: "1:653404873102:web:989652741d5e05281f84df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
export { storage }