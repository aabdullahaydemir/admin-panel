import {
  FaList,
  FaPlus,
  FaDatabase,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <h1 className="panel-title">Admin Panel</h1>

      {/* 🔥 MENU */}
      <ul className="menu">
        <li
          className={`menu-item ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          <FaList /> Kelime Listesi
        </li>

        <li
          className={`menu-item ${activeTab === "add" ? "active" : ""}`}
          onClick={() => setActiveTab("add")}
        >
          <FaPlus /> Kelime Ekle
        </li>

        <li
          className={`menu-item ${activeTab === "db" ? "active" : ""}`}
          onClick={() => setActiveTab("db")}
        >
          <FaDatabase /> Veritabanı
        </li>

        <li
          className={`menu-item ${activeTab === "analytics" ? "active" : ""}`}
          onClick={() => setActiveTab("analytics")}
        >
          <FaChartBar /> Analitik
        </li>
      </ul>

      <button className="logout-btn" onClick={logout}>
        <FaSignOutAlt /> Çıkış
      </button>
    </aside>
  );
}
