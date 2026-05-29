import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBVtTQUcgNdIOJ85k8J39ytUp7zy-arKtM",
  authDomain: "microstore1-16cf5.firebaseapp.com",
  projectId: "microstore1-16cf5",
  storageBucket: "microstore1-16cf5.firebasestorage.app",
  messagingSenderId: "37736794350",
  appId: "1:37736794350:web:0e053c82946fc07306cbff"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const fs = firebase.firestore();
const storage = firebase.storage();

export { auth, fs, storage };