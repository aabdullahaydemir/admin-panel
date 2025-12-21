import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

export default function Analytics() {
  const [userCount, setUserCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [todayWordCount, setTodayWordCount] = useState(0);
  const [lastWords, setLastWords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      // 👤 USERS
      const usersSnap = await getDocs(collection(db, "users"));
      setUserCount(usersSnap.size);

      // 📚 WORDS
      const wordsSnap = await getDocs(collection(db, "words"));
      setWordCount(wordsSnap.size);

      const wordsData = wordsSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // 📅 BUGÜN EKLENENLER
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const todayCount = wordsData.filter(w =>
        w.addedAt && w.addedAt.toDate() >= today
      ).length;

      setTodayWordCount(todayCount);

      // 🆕 SON 5 KELİME
      const sorted = wordsData
        .filter(w => w.addedAt)
        .sort((a, b) => b.addedAt.seconds - a.addedAt.seconds)
        .slice(0, 5);

      setLastWords(sorted);
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="card">Yükleniyor...</div>;
  }

  return (
    <div className="card">
      <h2>Kullanıcı Analitiği</h2>

      <div style={{ marginTop: 20 }}>
        <p>👤 Toplam Kullanıcı: <b>{userCount}</b></p>
        <p>📚 Toplam Kelime: <b>{wordCount}</b></p>
        <p>🆕 Bugün Eklenen Kelime: <b>{todayWordCount}</b></p>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <h3>Son Eklenen Kelimeler</h3>
      <ul style={{ marginTop: 10 }}>
        {lastWords.length === 0 && <li>Henüz kelime yok</li>}
        {lastWords.map(w => (
          <li key={w.id}>{w.word}</li>
        ))}
      </ul>
    </div>
  );
}
