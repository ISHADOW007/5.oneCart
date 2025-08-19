import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";






const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "onecart-aca66.firebaseapp.com",
  projectId: "onecart-aca66",
  storageBucket: "onecart-aca66.firebasestorage.app",
  messagingSenderId: "788591499684",
  appId: "1:788591499684:web:8e66b5456fa46418e3c931"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()


export {auth , provider}
