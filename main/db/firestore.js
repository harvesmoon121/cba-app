import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-app.js'
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js'
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js'
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-storage.js"

const firebaseConfig = {
    apiKey: "AIzaSyAxEfFqAW1krRg7zAqFyx61cMF0rmkmBcA",
    authDomain: "dyci-learned.firebaseapp.com",
    projectId: "dyci-learned",
    storageBucket: "dyci-learned.appspot.com",
    messagingSenderId: "1041200915655",
    appId: "1:1041200915655:web:7c9a378a138c3bf03c0ae2"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export {app, auth, db, storage};