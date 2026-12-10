import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase.js";
import { projects as local } from "../data.js";

export default function useProjects() {
  const [items, setItems] = useState(local);
  const [source, setSource] = useState("local");
  useEffect(() => {
    if (!db) return;
    getDocs(query(collection(db, "projects"), orderBy("order")))
      .then((s) => { if (!s.empty) { setItems(s.docs.map((d) => d.data())); setSource("firestore"); } })
      .catch(() => {});
  }, []);
  return { items, source };
}
