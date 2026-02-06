import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { api } from "../api/axios";
import { saveAuth } from "../auth/auth";
// import Layout from "../components/Layout";

import "../styles/ui.css";

export default function LoginPage() {
  const nav = useNavigate();

  const [email, setEmail] = useState("hrd@mail.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      saveAuth(res.data.access_token, res.data.user);

      if (res.data.user.role === "HRD") nav("/hrd/attendance");
      else nav("/employee/checkin");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message =
          (err.response?.data as { message?: string })?.message ??
          "Login failed";
        setError(message);
      } else {
        setError("Login failed");
      }
    }
  }

  return (
    <div
      className="page"
      style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}
    >
      <div className="card">
        <h1 style={{ textAlign: "center" }}>WFH ATTENDANCE</h1>
        <h2 className="title">Login</h2>
        <p className="subtitle">Enter your account to continue</p>

        <form className="form" onSubmit={onLogin}>
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="button" type="submit">
            Login
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
