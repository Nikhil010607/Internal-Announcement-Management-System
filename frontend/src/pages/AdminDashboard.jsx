
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/announcements", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAnnouncements(response.data.announcements || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load announcements."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load announcement details into the form
  const handleEditClick = (announcement) => {
    setIsEditing(true);
    setEditingId(announcement._id);

    setTitle(announcement.title);
    setDescription(announcement.description);

    setExpiryDate(
      new Date(announcement.expiryDate)
        .toISOString()
        .split("T")[0]
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete announcement
  const handleDeleteAnnouncement = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this announcement?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/announcements/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Announcement deleted successfully!");

      fetchAnnouncements();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to delete announcement."
      );
    }
  };

  // Show / Hide announcement
  const handleToggleVisibility = async (announcement) => {
    try {
      const token = localStorage.getItem("token");

      await API.patch(
        `/announcements/${announcement._id}/visibility`,
        {
          isVisible: !announcement.isVisible,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Announcement visibility updated successfully!");

      fetchAnnouncements();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to update announcement visibility."
      );
    }
  };

  // Create or update announcement
  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const announcementData = {
        title,
        description,
        expiryDate,
      };

      if (isEditing) {
        await API.put(
          `/announcements/${editingId}`,
          announcementData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Announcement updated successfully!");
      } else {
        await API.post(
          "/announcements",
          announcementData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Announcement created successfully!");
      }

      // Reset form
      setTitle("");
      setDescription("");
      setExpiryDate("");
      setIsEditing(false);
      setEditingId(null);

      fetchAnnouncements();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to save announcement."
      );
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setTitle("");
    setDescription("");
    setExpiryDate("");
    setIsEditing(false);
    setEditingId(null);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const totalAnnouncements = announcements.length;

const visibleAnnouncements = announcements.filter(
  (announcement) =>
    announcement.isVisible &&
    new Date(announcement.expiryDate) >= new Date()
).length;

const hiddenAnnouncements = announcements.filter(
  (announcement) =>
    !announcement.isVisible &&
    new Date(announcement.expiryDate) >= new Date()
).length;

const expiredAnnouncements = announcements.filter(
  (announcement) =>
    new Date(announcement.expiryDate) < new Date()
).length;
const filteredAnnouncements = announcements.filter((announcement) => {
  const matchesSearch = announcement.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const isExpired = new Date(announcement.expiryDate) < new Date();

  const status = isExpired
    ? "EXPIRED"
    : announcement.isVisible
    ? "VISIBLE"
    : "HIDDEN";

  const matchesStatus =
    statusFilter === "ALL" || status === statusFilter;

  return matchesSearch && matchesStatus;
});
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

        {/* Create / Edit Announcement Form */}
        <div className="create-announcement">

          <h2>
            {isEditing
              ? "Edit Announcement"
              : "Create New Announcement"}
          </h2>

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
              {isEditing
                ? "Update Announcement"
                : "Create Announcement"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="cancel-button"
              >
                Cancel Editing
              </button>
            )}

          </form>
        </div>

        {/* All Announcements */}
        <div className="announcement-stats">

  <div className="stat-card">
    <h3>Total Announcements</h3>
    <p>{totalAnnouncements}</p>
  </div>

  <div className="stat-card">
    <h3>Visible</h3>
    <p>{visibleAnnouncements}</p>
  </div>

  <div className="stat-card">
    <h3>Hidden</h3>
    <p>{hiddenAnnouncements}</p>
  </div>

  <div className="stat-card">
    <h3>Expired</h3>
    <p>{expiredAnnouncements}</p>
  </div>

</div>
<h2>All Announcements</h2>
        <div className="announcement-filters">

  <input
    type="text"
    placeholder="Search announcements by title..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="ALL">All Announcements</option>
    <option value="VISIBLE">Visible</option>
    <option value="HIDDEN">Hidden</option>
    <option value="EXPIRED">Expired</option>
  </select>

</div>

        {loading && <p>Loading announcements...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && announcements.length === 0 && (
          <p>No announcements found.</p>
        )}

        <div className="announcement-list">

          {filteredAnnouncements.map((announcement) => (
            

            <div
              className="admin-announcement-card"
              key={announcement._id}
            >

              <h3>{announcement.title}</h3>
              <p className="announcement-status">
                Status:{" "}
                {new Date(announcement.expiryDate) < new Date()
                  ? "Expired"
                  : announcement.isVisible
                  ? "Visible"
                  : "Hidden"}
              </p>

              <p>{announcement.description}</p>

              <p className="admin-expiry-date">
                Expiry Date:{" "}
                {new Date(
                  announcement.expiryDate
                ).toLocaleDateString()}
              </p>

              <button
                onClick={() => handleEditClick(announcement)}
                className="edit-button"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDeleteAnnouncement(announcement._id)
                }
                className="delete-button"
              >
                Delete
              </button>

              <button
                onClick={() => handleToggleVisibility(announcement)}
                className="visibility-button"
              >
                {announcement.isVisible
                  ? "Hide Announcement"
                  : "Show Announcement"}
              </button>

            </div>

          ))}

        </div>

      </main>
    </div>
  );
}

export default AdminDashboard;
