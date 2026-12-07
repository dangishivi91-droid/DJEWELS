import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function switchMode(newMode) {
    setMode(newMode);
    setError("");
    setConfirmPassword("");
  }

  async function submitAuth(authMode, credentials = {}) {
    setError("");
    setIsLoading(true);

    const cleanEmail = credentials.email.trim().toLowerCase();
    const authPassword = credentials.password;

    const payload =
      authMode === "signup"
        ? { name: credentials.name.trim(), email: cleanEmail, password: authPassword }
        : { email: cleanEmail, password: authPassword };

    try {
      const data =
        authMode === "signup"
          ? await api.signup(payload)
          : await api.login(payload);

      if (!data.token) {
        throw new Error("Backend se login token nahi mila.");
      }

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("isLoggedIn", "true");
      navigate("/home");
    } catch (requestError) {
      setError(
        requestError.message ||
          "Backend se connect nahi ho pa raha. Django server check karo."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords match nahi karte.");
      return;
    }

    submitAuth(mode, { name, email, password });
  }

  function handleAutoLogin() {
    if (!email.trim() || !password) {
      setError("Auto Login ke liye email aur password bharo.");
      return;
    }

    submitAuth("login", { email, password });
  }

  return (
    <>
      <style>{`
        .auth-page{min-height:100vh;display:grid;place-items:center;box-sizing:border-box;padding:28px 16px;background:linear-gradient(135deg,#eff6ff,#f8fafc 58%,#eef2ff);font-family:Arial,Helvetica,sans-serif}
        .auth-card{width:min(100%,420px);box-sizing:border-box;padding:34px;border:1px solid #e2e8f0;border-radius:18px;background:#fff;box-shadow:0 20px 55px rgba(23,37,84,.1)}
        .auth-brand{display:inline-block;margin-bottom:24px;color:#172554;font-size:1.2rem;font-weight:750;letter-spacing:-.04em;text-decoration:none}
        .auth-title{margin:0 0 8px;color:#0f172a;font-size:1.8rem;letter-spacing:-.04em}
        .auth-subtitle{margin:0 0 22px;color:#64748b;line-height:1.55}
        .auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:22px;padding:5px;border-radius:10px;background:#f1f5f9}
        .auth-tab{min-height:40px;border:0;border-radius:7px;background:transparent;color:#475569;cursor:pointer;font:inherit;font-weight:650}
        .auth-tab.active{background:#fff;color:#1d4ed8;box-shadow:0 1px 4px rgba(15,23,42,.1)}
        .auth-form{display:grid;gap:15px}
        .auth-field{display:grid;gap:7px}
        .auth-label{color:#334155;font-size:.9rem;font-weight:650}
        .auth-input{width:100%;min-height:45px;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:9px;outline:none;background:#fff;color:#0f172a;font:inherit}
        .auth-input:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.14)}
        .auth-error{margin:0;color:#b91c1c;font-size:.9rem;line-height:1.5}
        .auth-submit{min-height:47px;margin-top:3px;border:0;border-radius:9px;background:#1d4ed8;color:#fff;cursor:pointer;font:inherit;font-weight:700}
        .auth-submit:hover:not(:disabled){background:#1e40af}
        .auth-submit:disabled{cursor:wait;opacity:.7}
        .auth-auto{width:100%;min-height:43px;border:1px solid #2563eb;border-radius:9px;background:#fff;color:#1d4ed8;cursor:pointer;font:inherit;font-weight:700}
        .auth-auto:hover:not(:disabled){background:#eff6ff}
        .auth-auto:disabled{cursor:wait;opacity:.7}
        .auth-note{margin:17px 0 0;color:#64748b;font-size:.8rem;line-height:1.5;text-align:center}
        @media(max-width:480px){.auth-card{padding:27px 21px}}
      `}</style>

      <main className="auth-page">
        <section className="auth-card" aria-labelledby="auth-title">
          <a className="auth-brand" href="/">MyWebsite</a>

          <h1 className="auth-title" id="auth-title">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>

          <p className="auth-subtitle">
            {mode === "login" ? "Login to continue." : "Sign up to get started."}
          </p>

          <div className="auth-tabs" role="tablist" aria-label="Account options">
            <button
              className={`auth-tab${mode === "login" ? " active" : ""}`}
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => switchMode("login")}
            >
              Login
            </button>

            <button
              className={`auth-tab${mode === "signup" ? " active" : ""}`}
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              onClick={() => switchMode("signup")}
            >
              Sign up
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="auth-field">
                <label className="auth-label" htmlFor="auth-name">Name</label>
                <input
                  className="auth-input"
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label className="auth-label" htmlFor="auth-email">Email address</label>
              <input
                className="auth-input"
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="auth-password">Password</label>
              <input
                className="auth-input"
                id="auth-password"
                name="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                placeholder="Enter password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {mode === "signup" && (
              <div className="auth-field">
                <label className="auth-label" htmlFor="auth-confirm-password">
                  Confirm password
                </label>
                <input
                  className="auth-input"
                  id="auth-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </div>
            )}

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button className="auth-submit" type="submit" disabled={isLoading}>
              {isLoading
                ? "Please wait..."
                : mode === "login"
                  ? "Login"
                  : "Create account"}
            </button>

            {mode === "login" && (
              <button
                className="auth-auto"
                type="button"
                onClick={handleAutoLogin}
                disabled={isLoading}
              >
                Auto Login
              </button>
            )}
          </form>

          <p className="auth-note">
            Your login and signup details are checked by the Django backend.
          </p>
        </section>
      </main>
    </>
  );
}

export default Login;