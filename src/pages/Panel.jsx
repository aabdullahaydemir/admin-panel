import { useState } from "react";

import Sidebar from "../components/panel/Sidebar";
import Dashboard from "../components/panel/Dashboard";
import AddWord from "../components/panel/AddWord";
import DatabaseInfo from "../components/panel/DatabaseInfo";
import Analytics from "../components/panel/Analytics";

import useAdminGuard from "../hooks/useAdminGuard";
import "./Panel.css";
import { useEffect } from "react";
export default function Panel() {
  const loading = useAdminGuard();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-bold">
        Yükleniyor...
      </div>
    );
  }

  return (
    <div className="panel-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "add" && <AddWord />}
        {activeTab === "db" && <DatabaseInfo />}
        {activeTab === "analytics" && <Analytics />}
      </main>
    </div>
  );
}
