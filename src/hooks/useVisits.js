import { useEffect, useState } from "react";
import { doc, increment, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase.js";

export default function useVisits() {
  const [visits, setVisits] = useState(null);
  useEffect(() => {
    if (!db) return;
    const ref = doc(db, "stats", "site");
    try {
      if (!sessionStorage.getItem("counted")) {
        sessionStorage.setItem("counted", "1");
        setDoc(ref, { visits: increment(1) }, { merge: true }).catch(() => {});
      }
    } catch {}
    return onSnapshot(ref, (s) => setVisits(s.data()?.visits ?? null), () => {});
  }, []);
  return visits;
}
