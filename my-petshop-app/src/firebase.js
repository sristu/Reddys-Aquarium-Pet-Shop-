import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const fetchReviews = () => getDocs(collection(db, "reviews"));
export const submitReview = (data) => addDoc(collection(db, "reviews"), data);
export const uploadImage = (file, path) => {
  const storageRef = ref(storage, path);
  return uploadBytes(storageRef, file).then(() => getDownloadURL(storageRef));
};