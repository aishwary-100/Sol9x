import React, { useState } from "react";
import API from "../api.js";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await API.post("/auth/login", form);
      // backend returns { token, user: { id, name, email, role } }
      const token = res.data.token;
      const user = res.data.user;
      if (!token || !user) throw new Error("Invalid response from server");
      login(user, token);
      // store whole auth object for api interceptor and fallback
      localStorage.setItem("auth", JSON.stringify({ user, token }));
      navigate(user.role === "Admin" ? "/admin" : "/student");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <input autoComplete="off" name="email" placeholder="Email" type="email" value={form.email} onChange={onChange} required />
        <input autoComplete="new-password" name="password" placeholder="Password" type="password" value={form.password} onChange={onChange} required />
        <button type="submit">Login</button>
      </form>
      <p style={{ textAlign: "center", marginTop: 10 }}>
        New? <Link to="/signup">Create account</Link>
      </p>
    </div>
  );
}
