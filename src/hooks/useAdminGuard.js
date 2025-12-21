import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function useAdminGuard() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("AUTH USER:", user);

      if (!user) {
        console.log("❌ USER YOK → LOGIN");
        navigate("/");
        return;
      }

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      console.log("FIRESTORE DOC EXISTS:", snap.exists());
      console.log("FIRESTORE DATA:", snap.data());

      if (!snap.exists()) {
        console.log("❌ USER DOC YOK → LOGOUT");
        await signOut(auth);
        navigate("/");
        return;
      }

      if (snap.data().role !== "admin") {
        console.log("❌ ROLE ADMIN DEĞİL → LOGOUT");
        await signOut(auth);
        navigate("/");
        return;
      }

      console.log("✅ ADMIN DOĞRULANDI");
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return loading;
}
