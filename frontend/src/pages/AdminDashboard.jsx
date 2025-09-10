import React, { useEffect, useState } from "react";
import API from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "../App.css";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: "", email: "", course: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/students");
      setStudents(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post("/students", newStudent);
      setNewStudent({ name: "", email: "", course: "" });
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || "Add failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this student?")) return;
    try {
      await API.delete(`/students/${id}`);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const handleEdit = async (id) => {
    const name = prompt("Enter new name:");
    if (!name) return;
    try {
      await API.put(`/students/${id}`, { name });
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || "Edit failed");
    }
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h2>Admin Dashboard</h2>
        <div>
          <span style={{ marginRight: 10 }}>{user?.name} (Admin)</span>
          <button className="logout-btn" onClick={() => { logout(); window.location = "/login"; }}>Logout</button>
        </div>
      </div>

      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Name" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} required />
        <input placeholder="Email" type="email" value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} required />
        <input placeholder="Course" value={newStudent.course} onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })} required />
        <button type="submit">Add Student</button>
      </form>

      {loading ? <p>Loading students...</p> : (
        <>
          {error && <p className="error">{error}</p>}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Enrollment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.course}</td>
                    <td>{s.enrollmentDate ? new Date(s.enrollmentDate).toLocaleDateString() : "-"}</td>
                    <td className="actions">
                      <button className="edit-btn" onClick={() => handleEdit(s._id)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(s._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && <tr><td colSpan="5">No students found.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
