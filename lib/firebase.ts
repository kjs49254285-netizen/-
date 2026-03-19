import { initializeApp, getApps } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBOmE_c-rnU43-RD-nXvIrBfZt52Wur2kg",
  authDomain: "calander-todo-6c44b.firebaseapp.com",
  projectId: "calander-todo-6c44b",
  storageBucket: "calander-todo-6c44b.firebasestorage.app",
  messagingSenderId: "897290179333",
  appId: "1:897290179333:web:719c5d81a21398f9ba1d6c",
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

export const db = getFirestore(app)
