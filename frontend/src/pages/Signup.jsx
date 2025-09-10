import React, { useState } from "react";
import API from "../api.js";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Student" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await API.post("/auth/signup", form);
      // signup returns token & user - but backend may return just success; safe redirect to login
      if (res.data?.token && res.data?.user) {
        localStorage.setItem("auth", JSON.stringify({ user: res.data.user, token: res.data.token }));
      }
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Sign Up</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <input autoComplete="off" name="name" placeholder="Full name" value={form.name} onChange={onChange} required />
        <input autoComplete="off" name="email" placeholder="Email" type="email" value={form.email} onChange={onChange} required />
        <input autoComplete="new-password" name="password" placeholder="Password" type="password" value={form.password} onChange={onChange} required />
        <select name="role" value={form.role} onChange={onChange}>
          <option value="Student">Student</option>
          <option value="Admin">Admin</option>
        </select>
        <button type="submit">Create account</button>
      </form>
      <p style={{ textAlign: "center", marginTop: 10 }}>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
