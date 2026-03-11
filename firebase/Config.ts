import { initializeApp } from "firebase/app"
import { getFirestore, Firestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey:,
  authDomain:,
  projectId:,
  storageBucket:,
  messagingSenderId:,
  appId:,
}

const app = initializeApp(firebaseConfig)
const firestore: Firestore = getFirestore(app)

export { firestore }