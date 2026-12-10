// Run once after filling .env:  npm run seed
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { projects } from "../src/data.js";

const e = process.env;
const db = getFirestore(initializeApp({
  apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: e.VITE_FIREBASE_PROJECT_ID, appId: e.VITE_FIREBASE_APP_ID,
}));
// Temporarily allow writes in the console (or paste rules with `allow write: if true`) while seeding.
for (const [i, p] of projects.entries()) {
  await setDoc(doc(db, "projects", String(i + 1).padStart(2, "0")), { ...p, order: i });
  console.log("saved", p.title);
}
process.exit(0);
