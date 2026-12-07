
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/announcements/active", {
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

    fetchAnnouncements();
  }, []);

  const filteredAnnouncements = announcements.filter((announcement) =>
  announcement.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
);
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="employee-dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Internal Announcements</h2>
          <p>Employee Portal</p>
        </div>

        <div className="employee-profile">
          <span>Welcome, {user.name || "Employee"}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h1>Announcements</h1>
        <p className="dashboard-description">
          Stay updated with the latest organizational announcements.
        </p>
        <div className="employee-search">
         <input
           type="text"
           placeholder="Search announcements by title..."
           value={searchTerm}
           onChange={(e) => setSearchTerm(e.target.value)}
         />
        </div>

        {loading && <p>Loading announcements...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && announcements.length === 0 && (
          <div className="empty-message">
            <h3>No Active Announcements</h3>
            <p>There are currently no announcements available.</p>
          </div>
        )}

        <div className="announcement-grid">
          {filteredAnnouncements.map((announcement) => (
            <div className="announcement-card" key={announcement._id}>
              <h3>{announcement.title}</h3>

              <p>{announcement.description}</p>

              <div className="announcement-date">
                Expiry Date:{" "}
                {new Date(announcement.expiryDate).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default EmployeeDashboard;
