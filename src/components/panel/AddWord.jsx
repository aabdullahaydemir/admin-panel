import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

export default function AddWord() {
  const [form, setForm] = useState({
    en: "",
    tr: "",
    pronunciation: "",
    sentence_en: "",
    sentence_tr: "",
    image: ""
  });

  const [bulkText, setBulkText] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Tek kelime
  const addSingleWord = async () => {
    if (!form.en || !form.tr) {
      alert("EN ve TR zorunlu");
      return;
    }

    await addDoc(collection(db, "words"), {
      ...form,
      addedAt: serverTimestamp()
    });

    setForm({
      en: "",
      tr: "",
      pronunciation: "",
      sentence_en: "",
      sentence_tr: "",
      image: ""
    });

    setMessage("Kelime eklendi ✅");
  };

  // 🔥 TOPLU EKLEME
  // FORMAT:
  // en|tr|pronunciation|sentence_en|sentence_tr|image
  const addBulkWords = async () => {
    if (!bulkText.trim()) return;

    const lines = bulkText.split("\n");

    for (const line of lines) {
      const [
        en,
        tr,
        pronunciation,
        sentence_en,
        sentence_tr,
        image
      ] = line.split("|");

      if (!en || !tr) continue;

      await addDoc(collection(db, "words"), {
        en: en.trim(),
        tr: tr?.trim() || "",
        pronunciation: pronunciation?.trim() || "",
        sentence_en: sentence_en?.trim() || "",
        sentence_tr: sentence_tr?.trim() || "",
        image: image?.trim() || "",
        addedAt: serverTimestamp()
      });
    }

    setBulkText("");
    setMessage("Toplu kelime eklendi ✅");
  };

  return (
    <div className="card">
      <h2>Kelime Ekle</h2>

      {/* 🔹 TEK */}
      <input name="en" placeholder="İngilizce" value={form.en} onChange={handleChange} />
      <input name="tr" placeholder="Türkçe" value={form.tr} onChange={handleChange} />
      <input name="pronunciation" placeholder="Okunuş" value={form.pronunciation} onChange={handleChange} />
      <input name="image" placeholder="Resim URL" value={form.image} onChange={handleChange} />

      <textarea name="sentence_en" placeholder="İngilizce cümle" onChange={handleChange} value={form.sentence_en} />
      <textarea name="sentence_tr" placeholder="Türkçe cümle" onChange={handleChange} value={form.sentence_tr} />

      <button className="primary-btn" onClick={addSingleWord}>
        Tek Kelime Ekle
      </button>

      <hr style={{ margin: "25px 0" }} />

      {/* 🔥 TOPLU */}
      <h3>Toplu Kelime Ekle</h3>
      <p style={{ fontSize: 13 }}>
        Format: <b>en|tr|pronunciation|sentence_en|sentence_tr|image</b>
      </p>

      <textarea
        rows={6}
        placeholder={`apple|elma|ˈæpəl|I eat an apple.|Bir elma yerim.|https://...`}
        value={bulkText}
        onChange={(e) => setBulkText(e.target.value)}
      />

      <button className="primary-btn" onClick={addBulkWords}>
        Toplu Ekle
      </button>

      {message && <p style={{ marginTop: 10 }}>{message}</p>}
    </div>
  );
}
