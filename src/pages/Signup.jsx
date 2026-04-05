import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700;800&display=swap');

  .signup-root {
    font-family: 'DM Sans', sans-serif;
    background: #0d0f14;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #e8eaf0;
  }

  .signup-card {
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

  .signup-logo {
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

  .signup-title {
    font-family: 'Syne', sans-serif;
    font-size: 24px;
    font-weight: 800;
    color: #f0f2ff;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }

  .signup-subtitle {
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
  }

  .submit-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: white;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .submit-btn:hover::after { opacity: 0.07; }
  .submit-btn:active { transform: scale(0.98); }

  .signup-footer {
    text-align: center;
    margin-top: 20px;
    font-size: 13px;
    color: #5a5f7a;
  }

  .signup-footer a {
    color: #a78bfa;
    text-decoration: none;
    font-weight: 500;
  }

  .signup-footer a:hover { text-decoration: underline; }
`;

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      await signup(email, password);
      navigate("/");
    } catch {
      setError("Failed to create account");
    }
  };

  return (
    <div className="signup-root">
      <style>{styles}</style>

      <div className="signup-card">
        <div className="signup-logo">A</div>
        <div className="signup-title">Create account</div>
        <div className="signup-subtitle">Sign up to get started</div>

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
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="field-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-btn">
            Sign Up
          </button>
        </form>

        <div className="signup-footer">
          Already have an account? <a href="/login">Log in</a>
        </div>
      </div>
    </div>
  );
}

export default Signup;