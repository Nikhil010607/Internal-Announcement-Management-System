
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/announcements", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAnnouncements(response.data.announcements || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load announcements."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h2>Internal Announcements</h2>
          <p>Admin Portal</p>
        </div>

        <div className="admin-profile">
          <span>Welcome, {user.name || "Admin"}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-content">
        <h1>Admin Dashboard</h1>
        <p>Manage organizational announcements.</p>

        <h2>All Announcements</h2>

        {loading && <p>Loading announcements...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && announcements.length === 0 && (
          <p>No announcements found.</p>
        )}

        {announcements.map((announcement) => (
          <div key={announcement._id}>
            <h3>{announcement.title}</h3>
            <p>{announcement.description}</p>
          </div>
        ))}
      </main>
    </div>
  );
}

export default AdminDashboard;
