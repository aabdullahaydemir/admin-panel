import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email ve şifre giriniz");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/panel");
    } catch (error) {
      console.error("Firebase Auth Error:", error.code);
      alert("Giriş başarısız: " + error.code);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-10 rounded-xl shadow-xl w-96 text-center">
        <h1 className="text-3xl text-white font-bold mb-6">
          Admin Giriş
        </h1>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            w-full p-3 mb-4 rounded 
            bg-gray-700 text-white 
            placeholder-gray-300
            outline-none focus:ring-2 focus:ring-blue-500
          "
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="
            w-full p-3 mb-6 rounded 
            bg-gray-700 text-white 
            placeholder-gray-300
            outline-none focus:ring-2 focus:ring-blue-500
          "
        />

        <button
          onClick={handleLogin}
          className="
            w-full py-3 rounded font-bold
            bg-blue-600 hover:bg-blue-700
            text-white transition-all
          "
        >
          Giriş Yap
        </button>
      </div>
    </div>
  );
}
