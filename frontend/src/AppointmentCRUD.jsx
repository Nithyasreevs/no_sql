import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AppointmentCRUD() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ name: "", date: "", time: "", reason: "" });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState(""); // 🔍 NEW: search state

  const fetchAppointments = async () => {
    const res = await axios.get("http://localhost:5001/appointments");
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5001/appointments/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5001/appointments", form);
    }
    setForm({ name: "", date: "", time: "", reason: "" });
    fetchAppointments();
  };

  const handleEdit = (app) => {
    setForm(app);
    setEditingId(app._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5001/appointments/${id}`);
    fetchAppointments();
  };

  // 🔍 Filter appointments based on search input
  const filteredAppointments = appointments.filter((a) =>
    Object.values(a)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={styles.outerContainer}>
      <div style={styles.container}>
        <h2 style={styles.header}>📅 Hospital Appointment Booking</h2>

        {/* 🔍 Search Bar */}
        <input
          type="text"
          placeholder="Search by name, date, or reason..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={styles.input}
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            style={styles.input}
          />
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Reason"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            {editingId ? "Update" : "Book"}
          </button>
        </form>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Time</th>
                <th style={styles.th}>Reason</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((a) => (
                  <tr key={a._id} style={styles.tr}>
                    <td style={styles.td}>{a.name}</td>
                    <td style={styles.td}>{a.date}</td>
                    <td style={styles.td}>{a.time}</td>
                    <td style={styles.td}>{a.reason}</td>
                    <td style={styles.td}>{a.status || "Pending"}</td>
                    <td style={styles.td}>
                      <button style={styles.actionBtn} onClick={() => handleEdit(a)}>
                        Edit
                      </button>
                      <button
                        style={{ ...styles.actionBtn, backgroundColor: "#f87171" }}
                        onClick={() => handleDelete(a._id)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ padding: 20, textAlign: "center", color: "#6b7280" }}>
                    No matching appointments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  outerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: 20,
  },
  container: {
    width: "100%",
    maxWidth: 800,
    padding: 30,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  header: {
    marginBottom: 20,
  },
  searchInput: {
    width: "80%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: 14,
    marginBottom: 20,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginBottom: 30,
    alignItems: "center",
  },
  input: {
    width: "80%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: 14,
  },
  button: {
    width: "50%",
    padding: 12,
    borderRadius: 8,
    border: "none",
    backgroundColor: "#4f46e5",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 16,
  },
  tableWrapper: {
    overflowX: "auto",
    display: "flex",
    justifyContent: "center",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: 12,
    overflow: "hidden",
    minWidth: 600,
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#e0e7ff",
    fontWeight: 600,
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid #f3f4f6",
  },
  tr: {
    transition: "background 0.2s",
  },
  actionBtn: {
    marginRight: 5,
    padding: "6px 10px",
    borderRadius: 6,
    border: "none",
    backgroundColor: "#60a5fa",
    color: "#fff",
    cursor: "pointer",
    fontSize: 12,
  },
};
th