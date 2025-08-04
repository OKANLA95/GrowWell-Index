// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBVKIOFo-kJpNFyxiBld5BqnPhClfvpF2Q',
  authDomain: 'growwell-ghana.firebaseapp.com',
  projectId: 'growwell-ghana',
  storageBucket: 'growwell-ghana.appspot.com',
  messagingSenderId: '901150458766',
  appId: '1:901150458766:web:c25a7aad0a034708119adf',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

