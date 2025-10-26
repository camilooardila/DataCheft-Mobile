import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyACzXFH3-UaHKOe8b3sXyn9qhGmDTu-mQM",
  authDomain: "datacheft-374f3.firebaseapp.com",
  projectId: "datacheft-374f3",
  storageBucket: "datacheft-374f3.appspot.com",
  messagingSenderId: "842822578077",
  appId: "1:842822578077:web:95e4bb1867a1dfca290974",
  measurementId: "G-GRLGYSXNLS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
