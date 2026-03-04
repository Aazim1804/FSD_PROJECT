import { useState, useEffect } from "react";
import Login from "./Login";
import Registration from "./Registration";

export default function AuthModal({ onAuthenticated }) {
  const [activeModal, setActiveModal] = useState("login"); // ✅ default to login

  useEffect(() => {
    const token = localStorage.getItem("token");

    // If already logged in, close immediately
    if (token && onAuthenticated) {
      onAuthenticated();
    }
  }, [onAuthenticated]);

  return (
    <>
      {/* LOGIN MODAL */}
      {activeModal === "login" && (
        <Login
          onClose={() => setActiveModal(null)}
          onSwitchToRegister={() => setActiveModal("register")}
        />
      )}

      {/* REGISTER MODAL */}
      {activeModal === "register" && (
        <Registration
          onClose={() => setActiveModal(null)}
          onSwitchToLogin={() => setActiveModal("login")}
        />
      )}
    </>
  );
}
 