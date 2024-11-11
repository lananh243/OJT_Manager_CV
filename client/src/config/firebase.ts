// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUhV-MnQLetM2oM2y2vWyqyY0Mf4RqRQU",
  authDomain: "ojt2-2fbb5.firebaseapp.com",
  projectId: "ojt2-2fbb5",
  storageBucket: "ojt2-2fbb5.firebasestorage.app",
  messagingSenderId: "958495858431",
  appId: "1:958495858431:web:9d86f9f8f10bd463bcf6ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); 
const storage = getStorage(app);
export { storage }