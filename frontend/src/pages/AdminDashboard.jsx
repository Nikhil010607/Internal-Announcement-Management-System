
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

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

  
const handleCreateAnnouncement = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    await API.post(
      "/announcements",
      {
        title,
        description,
        expiryDate,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Announcement created successfully!");

    setTitle("");
    setDescription("");
    setExpiryDate("");

    fetchAnnouncements();
  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Failed to create announcement."
    );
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

<div className="create-announcement">
  <h2>Create New Announcement</h2>

  <form onSubmit={handleCreateAnnouncement}>
    <label>Announcement Title</label>

    <input
      type="text"
      placeholder="Enter announcement title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />

    <label>Description</label>

    <textarea
      placeholder="Enter announcement description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      rows="5"
      required
    />

    <label>Expiry Date</label>

    <input
      type="date"
      value={expiryDate}
      onChange={(e) => setExpiryDate(e.target.value)}
      min={new Date().toLocaleDateString("en-CA")}
      required
    />

    <button type="submit">
      Create Announcement
    </button>
  </form>
</div>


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
