// src/pages/AddWordForm.jsx
import { useState } from "react";

export default function AddWordForm() {
  const [word, setWord] = useState("");

  const handleAdd = () => {
    if (word.trim() === "") return;
    console.log("Kelime eklendi:", word);
    setWord("");
  };

  return (
    <div className="bg-white p-5 rounded shadow mb-5">
      <input
        type="text"
        placeholder="Yeni kelime..."
        value={word}
        onChange={(e) => setWord(e.target.value)}
        className="p-2 border rounded w-full mb-2"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Ekle
      </button>
    </div>
  );
}
