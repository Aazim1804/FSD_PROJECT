import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";

export default function Login({ onClose, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShowError(false);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        setShowError(true);

        // Auto-hide popup after 3 seconds
        setTimeout(() => setShowError(false), 1000);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      onClose();

      setTimeout(() => {
        if (data.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/");
        }
      }, 100);

    } catch (err) {
      setError("Server error. Please try again.");
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">

        {showError && (
          <div className="auth-toast-error">
            <span>⚠️ {error}</span>
          </div>
        )}

        <button className="auth-close" onClick={onClose}>×</button>

        <span className="auth-eyebrow">RestoCabana</span>
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">
          Sign in to continue your dining journey
        </p>

        <form onSubmit={handleLogin}>
          <div className="auth-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-primary-btn"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account?
          <span onClick={onSwitchToRegister}> Create one</span>
        </p>
      </div>
    </div>
  );
}
