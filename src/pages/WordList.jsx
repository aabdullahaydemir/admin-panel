// src/pages/WordList.jsx
import { useState } from "react";

export default function WordList() {
  const [words, setWords] = useState(["Merhaba", "React", "Firebase"]);

  return (
    <div className="bg-white p-5 rounded shadow">
      <ul className="list-disc pl-5">
        {words.map((w, i) => (
          <li key={i} className="mb-1">
            {w}
          </li>
        ))}
      </ul>
    </div>
  );
}
