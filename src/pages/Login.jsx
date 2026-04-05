import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700;800&display=swap');

  .login-root {
    font-family: 'DM Sans', sans-serif;
    background: #0d0f14;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #e8eaf0;
  }

  .login-card {
    background: #13151c;
    border: 1px solid #1e2130;
    border-radius: 20px;
    padding: 40px 36px;
    width: 100%;
    max-width: 420px;
    animation: fadeUp 0.35s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .login-logo {
    width: 40px; height: 40px;
    background: linear-gradient(135deg, #6c63ff, #a78bfa);
    border-radius: 11px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 15px;
    color: white;
    margin-bottom: 24px;
  }

  .login-title {
    font-family: 'Syne', sans-serif;
    font-size: 24px;
    font-weight: 800;
    color: #f0f2ff;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }

  .login-subtitle {
    font-size: 13px;
    color: #5a5f7a;
    margin-bottom: 32px;
  }

  .error-banner {
    background: #7f1d1d33;
    border: 1px solid #f8717144;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13px;
    color: #f87171;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .field-group {
    margin-bottom: 16px;
  }

  .field-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #5a5f7a;
    margin-bottom: 7px;
  }

  .field-input {
    width: 100%;
    background: #0d0f14;
    border: 1px solid #1e2130;
    border-radius: 10px;
    padding: 11px 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #e8eaf0;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    box-sizing: border-box;
  }

  .field-input::placeholder { color: #3a3f55; }

  .field-input:focus {
    border-color: #6c63ff88;
    box-shadow: 0 0 0 3px #6c63ff14;
  }

  .submit-btn {
    width: 100%;
    padding: 13px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #6c63ff, #a78bfa);
    color: white;
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.03em;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    margin-top: 8px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .submit-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: white;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .submit-btn:hover:not(:disabled)::after { opacity: 0.07; }
  .submit-btn:active:not(:disabled) { transform: scale(0.98); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .spinner {
    width: 14px; height: 14px;
    border: 2px solid #ffffff55;
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .login-footer {
    text-align: center;
    margin-top: 20px;
    font-size: 13px;
    color: #5a5f7a;
  }

  .login-footer a {
    color: #a78bfa;
    text-decoration: none;
    font-weight: 500;
  }

  .login-footer a:hover { text-decoration: underline; }
`;

function Login() {
  const navigate = useNavigate();
  const { login, currentUser, isAdmin } = useAuth();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  if (currentUser) {
    return <Navigate to={isAdmin ? "/admin" : "/"} />;
  }

  const clearError = () => setError("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      if (isAdmin) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to log in. Check email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <style>{styles}</style>

      <div className="login-card">
        <div className="login-logo">A</div>
        <div className="login-title">Welcome back</div>
        <div className="login-subtitle">Sign in to your account</div>

        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label className="field-label">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="field-input"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (error) clearError(); }}
              required
            />
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="field-input"
              value={password}
              onChange={(e) => { setPassword(e.target.value); if (error) clearError(); }}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? <><div className="spinner" /> Logging in…</> : "Login"}
          </button>
        </form>

        <div className="login-footer">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}

export default Login;