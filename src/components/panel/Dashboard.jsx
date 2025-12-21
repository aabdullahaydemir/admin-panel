import { useState } from "react";
import useWords from "../../hooks/useWords";
import { FaTrash, FaEdit, FaSave, FaTimes } from "react-icons/fa";

export default function Dashboard() {
  const { words, loading, deleteWord, updateWord } = useWords();

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [editForm, setEditForm] = useState({
    en: "",
    tr: "",
    pronunciation: "",
    sentence_en: "",
    sentence_tr: "",
    image: ""
  });

  if (loading) {
    return <div className="card">Yükleniyor...</div>;
  }

  if (words.length === 0) {
    return <div className="card">Henüz kelime yok</div>;
  }

  // 🔍 ARAMA FİLTRESİ
  const filteredWords = words.filter((word) => {
    const text = `
      ${word.en}
      ${word.tr}
      ${word.sentence_en}
      ${word.sentence_tr}
    `.toLowerCase();

    return text.includes(search.toLowerCase());
  });

  // ✏️ Edit başlat
  const startEdit = (word) => {
    setEditId(word.id);
    setEditForm({
      en: word.en || "",
      tr: word.tr || "",
      pronunciation: word.pronunciation || "",
      sentence_en: word.sentence_en || "",
      sentence_tr: word.sentence_tr || "",
      image: word.image || ""
    });
  };

  const cancelEdit = () => {
    setEditId(null);
  };

  const saveEdit = () => {
    if (!editForm.en.trim() || !editForm.tr.trim()) return;
    updateWord(editId, editForm);
    cancelEdit();
  };

  return (
    <>
      {/* 🔍 SEARCH BAR (SABİT GENİŞLİK) */}
      <div style={{ maxWidth: 600, marginBottom: 20 }}>
        <div
          className="card"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 15
          }}
        >
          <input
            type="text"
            placeholder="Kelime ara (EN / TR / cümle)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1 }}
          />

          <span style={{ fontSize: 14, opacity: 0.7 }}>
            Toplam: {filteredWords.length}
          </span>
        </div>
      </div>

      {/* 📚 KELİME LİSTESİ */}
      <div className="cards-container">
        {filteredWords.map((word) => (
          <div className="card word-card" key={word.id}>
            {editId === word.id ? (
              <>
                {/* ===== EDIT FORM ===== */}
                <input
                  placeholder="İngilizce"
                  value={editForm.en}
                  onChange={(e) =>
                    setEditForm({ ...editForm, en: e.target.value })
                  }
                />

                <input
                  placeholder="Türkçe"
                  value={editForm.tr}
                  onChange={(e) =>
                    setEditForm({ ...editForm, tr: e.target.value })
                  }
                />

                <input
                  placeholder="Okunuş"
                  value={editForm.pronunciation}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      pronunciation: e.target.value
                    })
                  }
                />

                <input
                  placeholder="Resim URL"
                  value={editForm.image}
                  onChange={(e) =>
                    setEditForm({ ...editForm, image: e.target.value })
                  }
                />

                <textarea
                  placeholder="İngilizce cümle"
                  value={editForm.sentence_en}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      sentence_en: e.target.value
                    })
                  }
                />

                <textarea
                  placeholder="Türkçe cümle"
                  value={editForm.sentence_tr}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      sentence_tr: e.target.value
                    })
                  }
                />

                <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                  <button className="primary-btn" onClick={saveEdit}>
                    <FaSave /> Kaydet
                  </button>
                  <button className="logout-btn" onClick={cancelEdit}>
                    <FaTimes /> İptal
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* ===== GÖRÜNTÜLEME ===== */}
                <h3>
                  <b>{word.en}</b> — {word.tr}
                </h3>

                {word.pronunciation && (
                  <div style={{ fontSize: 14, opacity: 0.7 }}>
                    🔊 {word.pronunciation}
                  </div>
                )}

                {word.sentence_en && <p>{word.sentence_en}</p>}
                {word.sentence_tr && (
                  <p style={{ fontStyle: "italic", opacity: 0.8 }}>
                    {word.sentence_tr}
                  </p>
                )}

                {/* 🖼️ RESİM */}
                {word.image && (
                  <div
                    style={{
                      width: "100%",
                      height: 160,
                      overflow: "hidden",
                      borderRadius: 8,
                      marginTop: 10
                    }}
                  >
                    <img
                      src={word.image}
                      alt={word.en}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover"
                      }}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/400x250?text=No+Image";
                      }}
                    />
                  </div>
                )}

                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={() => startEdit(word)}>
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteWord(word.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
