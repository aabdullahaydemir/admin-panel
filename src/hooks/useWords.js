import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";

export default function useWords() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Kelimeleri çek
  const fetchWords = async () => {
    const snap = await getDocs(collection(db, "words"));
    const list = snap.docs.map(d => ({
      id: d.id,
      ...d.data()
    }));
    setWords(list);
    setLoading(false);
  };

  // 🔹 Kelime ekle
  const addWord = async (data) => {
    await addDoc(collection(db, "words"), {
      ...data,
      addedAt: serverTimestamp()
    });
    fetchWords();
  };
// 🔹 Kelime güncelle
// 🔹 Kelime güncelle (YENİ MODEL)
const updateWord = async (id, data) => {
  await updateDoc(doc(db, "words", id), {
    ...data,
    updatedAt: serverTimestamp()
  });
  fetchWords();
};


  // 🔹 Kelime sil
  const deleteWord = async (id) => {
    await deleteDoc(doc(db, "words", id));
    fetchWords();
  };

  useEffect(() => {
    fetchWords();
  }, []);

 return {
  words,
  loading,
  addWord,
  deleteWord,
  updateWord
};

}
