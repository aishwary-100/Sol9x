import React, { useEffect, useState } from "react";
import API from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "../App.css";

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in as a student.");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/students/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`, // 🔑 important
          },
        });

        if (res.status === 403) {
          setError("Forbidden: Only students can view this profile.");
          return;
        }

        if (!res.ok) {
          const data = await res.json();
          setError(data.message || "Something went wrong.");
          return;
        }

        const data = await res.json();
        setStudent(data);
      } catch (err) {
        setError("Server error. Try again later.");
      }
    };

    fetchProfile();
  }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", textAlign: "center" }}>
      <h2>🎓 Student Dashboard</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {student ? (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "20px",
            marginTop: "20px",
            background: "#f9f9f9",
          }}
        >
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Course:</strong> {student.course}</p>
          <p><strong>Enrolled:</strong> {new Date(student.enrollmentDate).toLocaleDateString()}</p>
        </div>
      ) : !error ? (
        <p>Loading profile...</p>
      ) : null}
    </div>
  );
}
