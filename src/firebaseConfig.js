// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config object
const firebaseConfig = {
  apiKey: "AIzaSyA0ixwRZX460iDZg_NuMmiN-p2itUh32E4",
  authDomain: "test-prep-app-14dad.firebaseapp.com",
  projectId: "test-prep-app-14dad",
  storageBucket: "test-prep-app-14dad.appspot.com", // 🔧 Fixed this line (.app → .appspot.com)
  messagingSenderId: "378980814099",
  appId: "1:378980814099:web:69f80252a759640332dee6"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

// Export the services
export { auth, provider, db };

