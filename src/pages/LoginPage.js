import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";

const LoginPage = () => {
  const [mode, setMode] = useState("login"); // "login" atau "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const clearForm = () => {
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/AvatarSelection");
    } catch (err) {
      setError("Login gagal. Cek email dan password.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Akun berhasil dibuat. Silakan login.");
      clearForm();
      setMode("login");
    } catch (err) {
      setError(
        "Pendaftaran gagal. Gunakan email dan password yang valid (password min 6 karakter)."
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{mode === "login" ? "Login" : "Daftar Akun Baru"}</h2>

        {mode === "login" ? (
          <>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">Login</button>
            </form>
            {error && <p className="error">{error}</p>}
            <p className="switch-text">
              Belum punya akun?{" "}
              <button
                type="button"
                className="switch-button"
                onClick={() => {
                  clearForm();
                  setMode("register");
                }}
              >
                Daftar di sini
              </button>
            </p>
          </>
        ) : (
          <>
            <form onSubmit={handleRegister}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password (min 6 karakter)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              <button type="submit">Daftar</button>
            </form>
            {error && <p className="error">{error}</p>}
            <p className="switch-text">
              Sudah punya akun?{" "}
              <button
                type="button"
                className="switch-button"
                onClick={() => {
                  clearForm();
                  setMode("login");
                }}
              >
                Login di sini
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
