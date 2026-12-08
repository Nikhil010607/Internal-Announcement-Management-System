
import React, { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import {
  LayoutDashboard,
  Megaphone,
  Plus,
  Search,
  Bell,
  ShieldCheck,
  Users,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  RefreshCw,
  CalendarDays,
  Clock3,
  LogOut,
  X,
  ArrowUpDown,
  Grid2X2,
  List,
  TrendingUp,
  FileText,
  ChevronRight, 
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");
  const [viewMode, setViewMode] = useState("GRID");
  const [activeSection, setActiveSection] = useState("overview");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const token = localStorage.getItem("token");

  const getStatus = (announcement) => {
    if (new Date(announcement.expiryDate) < new Date()) {
      return "EXPIRED";
    }
    return announcement.isVisible ? "VISIBLE" : "HIDDEN";
  };

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/announcements", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAnnouncements(response.data.announcements || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load announcements. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const totalAnnouncements = announcements.length;

  const visibleAnnouncements = announcements.filter(
    (item) => getStatus(item) === "VISIBLE"
  ).length;

  const hiddenAnnouncements = announcements.filter(
    (item) => getStatus(item) === "HIDDEN"
  ).length;

  const expiredAnnouncements = announcements.filter(
    (item) => getStatus(item) === "EXPIRED"
  ).length;

  const filteredAnnouncements = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return announcements
      .filter((announcement) => {
        const matchesSearch =
          announcement.title.toLowerCase().includes(search) ||
          announcement.description.toLowerCase().includes(search);

        const matchesStatus =
          statusFilter === "ALL" ||
          getStatus(announcement) === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || a.expiryDate).getTime();
        const dateB = new Date(b.createdAt || b.expiryDate).getTime();

        return sortOrder === "NEWEST"
          ? dateB - dateA
          : dateA - dateB;
      });
  }, [announcements, searchTerm, statusFilter, sortOrder]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setExpiryDate("");
    setIsEditing(false);
    setEditingId(null);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
    setActiveSection("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditClick = (announcement) => {
    setIsEditing(true);
    setEditingId(announcement._id);
    setTitle(announcement.title);
    setDescription(announcement.description);
    setExpiryDate(
      new Date(announcement.expiryDate).toISOString().split("T")[0]
    );
    setShowForm(true);
    setActiveSection("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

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
        await API.post("/announcements", announcementData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        alert("Announcement created successfully!");
      }

      resetForm();
      setShowForm(false);
      setActiveSection("announcements");
      await fetchAnnouncements();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to save announcement."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this announcement?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/announcements/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await fetchAnnouncements();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to delete announcement."
      );
    }
  };

  const handleToggleVisibility = async (announcement) => {
    try {
      await API.patch(
        `/announcements/${announcement._id}/visibility`,
        { isVisible: !announcement.isVisible },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchAnnouncements();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to update announcement visibility."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const showAnnouncements = () => {
    setActiveSection("announcements");
    setShowForm(false);
  };

  const cancelForm = () => {
    resetForm();
    setShowForm(false);
    setActiveSection("announcements");
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <Bell size={22} />
          </div>
          <div>
            <h2>INTERNAL<span>HUB</span></h2>
            <p>ADMIN WORKSPACE</p>
          </div>
        </div>

        <div className="admin-nav-label">WORKSPACE</div>

        <nav className="admin-navigation">
          <button
            className={activeSection === "overview" ? "active" : ""}
            onClick={() => {
              setActiveSection("overview");
              setShowForm(false);
            }}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </button>

          <button
            className={activeSection === "announcements" ? "active" : ""}
            onClick={showAnnouncements}
          >
            <Megaphone size={18} />
            <span>Announcements</span>
            <span className="admin-nav-count">{totalAnnouncements}</span>
          </button>

          <button
            className={activeSection === "create" ? "active" : ""}
            onClick={openCreateForm}
          >
            <Plus size={18} />
            <span>Create Announcement</span>
          </button>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-security-card">
            <ShieldCheck size={21} />
            <div>
              <strong>Secure Workspace</strong>
              <span>Admin access protected</span>
            </div>
          </div>

          <button className="admin-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-topbar-label">ADMINISTRATION</span>
            <h3>Management Console</h3>
          </div>

          <div className="admin-topbar-user">
            <div className="admin-avatar">
              {(user.name || "A").charAt(0).toUpperCase()}
            </div>
            <div className="admin-user-details">
              <strong>{user.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <main className="admin-workspace">
          {activeSection === "overview" && !showForm && (
            <>
              <section className="admin-welcome-banner">
                <div className="admin-welcome-copy">
                  <span className="admin-eyebrow">
                    <TrendingUp size={14} /> YOUR COMPANY WORKSPACE
                  </span>
                  <h1>Welcome back, {user.name?.split(" ")[0] || "Admin"}!</h1>
                  <p>
                    Manage company updates and keep everyone informed
                    from one central workspace.
                  </p>
                  <button onClick={openCreateForm}>
                    <Plus size={17} /> Create announcement
                  </button>
                </div>

                <div className="admin-welcome-graphic">
                  <div className="admin-graphic-ring">
                    <Megaphone size={36} />
                  </div>
                </div>
              </section>

              <section className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="admin-stat-icon blue">
                    <FileText size={21} />
                  </div>
                  <div>
                    <span>Total announcements</span>
                    <strong>{totalAnnouncements}</strong>
                    <small>All announcements</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon green">
                    <Eye size={21} />
                  </div>
                  <div>
                    <span>Visible</span>
                    <strong>{visibleAnnouncements}</strong>
                    <small>Currently published</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon orange">
                    <EyeOff size={21} />
                  </div>
                  <div>
                    <span>Hidden</span>
                    <strong>{hiddenAnnouncements}</strong>
                    <small>Not shown to employees</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon purple">
                    <Clock3 size={21} />
                  </div>
                  <div>
                    <span>Expired</span>
                    <strong>{expiredAnnouncements}</strong>
                    <small>Past expiry date</small>
                  </div>
                </div>
              </section>

              <section className="admin-panel">
                <div className="admin-panel-heading">
                  <div>
                    <span className="admin-section-eyebrow">
                      <Megaphone size={14} /> CONTENT OVERVIEW
                    </span>
                    <h2>Recent Announcements</h2>
                    <p>Review and manage your latest company updates.</p>
                  </div>

                  <button
                    className="admin-outline-button"
                    onClick={showAnnouncements}
                  >
                    View all <ChevronRight size={16} />
                  </button>
                </div>

                {loading ? (
                  <p className="admin-feedback">Loading announcements...</p>
                ) : error ? (
                  <p className="admin-error">{error}</p>
                ) : announcements.length === 0 ? (
                  <div className="admin-empty-state">
                    <Megaphone size={30} />
                    <h3>No announcements yet</h3>
                    <p>Create your first announcement to get started.</p>
                  </div>
                ) : (
                  <div className="admin-recent-list">
                    {[...announcements]
                      .sort(
                        (a, b) =>
                          new Date(b.createdAt || b.expiryDate) -
                          new Date(a.createdAt || a.expiryDate)
                      )
                      .slice(0, 4)
                      .map((announcement) => (
                        <div
                          className="admin-recent-item"
                          key={announcement._id}
                        >
                          <div className="admin-recent-icon">
                            <Megaphone size={18} />
                          </div>
                          <div className="admin-recent-copy">
                            <strong>{announcement.title}</strong>
                            <span>
                              Expires {formatDate(announcement.expiryDate)}
                            </span>
                          </div>
                          <span
                            className={`admin-status ${getStatus(
                              announcement
                            ).toLowerCase()}`}
                          >
                            {getStatus(announcement)}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </section>
            </>
          )}

          {showForm && (
            <section className="admin-form-panel">
              <div className="admin-panel-heading">
                <div>
                  <span className="admin-section-eyebrow">
                    <FileText size={14} /> ANNOUNCEMENT MANAGEMENT
                  </span>
                  <h2>
                    {isEditing ? "Edit announcement" : "Create announcement"}
                  </h2>
                  <p>
                    Share important information with your employees.
                  </p>
                </div>

                <button
                  className="admin-icon-button"
                  onClick={cancelForm}
                  aria-label="Close form"
                >
                  <X size={19} />
                </button>
              </div>

              <form
                className="admin-announcement-form"
                onSubmit={handleCreateAnnouncement}
              >
                <div className="admin-form-field">
                  <label htmlFor="announcement-title">
                    Announcement title
                  </label>
                  <input
                    id="announcement-title"
                    type="text"
                    placeholder="e.g. Important company update"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={120}
                    required
                  />
                  <small>Keep the title clear and easy to understand.</small>
                </div>

                <div className="admin-form-field">
                  <label htmlFor="announcement-description">
                    Description
                  </label>
                  <textarea
                    id="announcement-description"
                    placeholder="Write the announcement details here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    required
                  />
                </div>

                <div className="admin-form-field">
                  <label htmlFor="announcement-expiry">
                    <CalendarDays size={15} /> Expiry date
                  </label>
                  <input
                    id="announcement-expiry"
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                  />
                  <small>
                    The announcement will no longer appear to employees after
                    its expiry date.
                  </small>
                </div>

                <div className="admin-form-actions">
                  <button
                    type="button"
                    className="admin-cancel-button"
                    onClick={cancelForm}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-primary-button"
                    disabled={saving}
                  >
                    <Plus size={17} />
                    {saving
                      ? "Saving..."
                      : isEditing
                      ? "Save changes"
                      : "Publish announcement"}
                  </button>
                </div>
              </form>
            </section>
          )}

          {activeSection === "announcements" && !showForm && (
            <section className="admin-panel admin-announcements-panel">
              <div className="admin-panel-heading">
                <div>
                  <span className="admin-section-eyebrow">
                    <Megaphone size={14} /> COMPANY UPDATES
                  </span>
                  <h2>All Announcements</h2>
                  <p>Search, filter and manage every announcement.</p>
                </div>

                <div className="admin-heading-actions">
                  <button
                    className="admin-outline-button"
                    onClick={fetchAnnouncements}
                    disabled={loading}
                  >
                    <RefreshCw size={15} /> Refresh
                  </button>
                  <button
                    className="admin-primary-button"
                    onClick={openCreateForm}
                  >
                    <Plus size={16} /> Create new
                  </button>
                </div>
              </div>

              <div className="admin-toolbar">
                <div className="admin-search-box">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search by title or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by status"
                >
                  <option value="ALL">All statuses</option>
                  <option value="VISIBLE">Visible</option>
                  <option value="HIDDEN">Hidden</option>
                  <option value="EXPIRED">Expired</option>
                </select>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  aria-label="Sort announcements"
                >
                  <option value="NEWEST">Newest first</option>
                  <option value="OLDEST">Oldest first</option>
                </select>

                <div className="admin-view-toggle">
                  <button
                    className={viewMode === "GRID" ? "selected" : ""}
                    onClick={() => setViewMode("GRID")}
                    aria-label="Grid view"
                  >
                    <Grid2X2 size={17} />
                  </button>
                  <button
                    className={viewMode === "LIST" ? "selected" : ""}
                    onClick={() => setViewMode("LIST")}
                    aria-label="List view"
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>

              <div className="admin-results-line">
                Showing <strong>{filteredAnnouncements.length}</strong> of{" "}
                <strong>{totalAnnouncements}</strong> announcements
              </div>

              {loading ? (
                <p className="admin-feedback">Loading announcements...</p>
              ) : error ? (
                <p className="admin-error">{error}</p>
              ) : filteredAnnouncements.length === 0 ? (
                <div className="admin-empty-state">
                  <Search size={30} />
                  <h3>No matching announcements</h3>
                  <p>Try changing your search or status filter.</p>
                  <button
                    className="admin-outline-button"
                    onClick={() => {
                      setSearchTerm("");
                      setStatusFilter("ALL");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div
                  className={`admin-announcement-grid ${
                    viewMode === "LIST" ? "list-view" : ""
                  }`}
                >
                  {filteredAnnouncements.map((announcement) => {
                    const status = getStatus(announcement);

                    return (
                      <article
                        className="admin-managed-card"
                        key={announcement._id}
                      >
                        <div className="admin-card-topline">
                          <div className="admin-card-icon">
                            <Megaphone size={19} />
                          </div>
                          <span
                            className={`admin-status ${status.toLowerCase()}`}
                          >
                            {status}
                          </span>
                        </div>

                        <div className="admin-card-content">
                          <h3>{announcement.title}</h3>
                          <p>{announcement.description}</p>
                        </div>

                        <div className="admin-card-date">
                          <CalendarDays size={15} />
                          <span>
                            Expires {formatDate(announcement.expiryDate)}
                          </span>
                        </div>

                        <div className="admin-card-actions">
                          <button
                            className="admin-action-edit"
                            onClick={() => handleEditClick(announcement)}
                          >
                            <Pencil size={15} /> Edit
                          </button>

                          <button
                            className="admin-action-visibility"
                            onClick={() =>
                              handleToggleVisibility(announcement)
                            }
                            disabled={status === "EXPIRED"}
                            title={
                              status === "EXPIRED"
                                ? "Expired announcements cannot be shown"
                                : ""
                            }
                          >
                            {announcement.isVisible ? (
                              <><EyeOff size={15} /> Hide</>
                            ) : (
                              <><Eye size={15} /> Show</>
                            )}
                          </button>

                          <button
                            className="admin-action-delete"
                            onClick={() =>
                              handleDeleteAnnouncement(announcement._id)
                            }
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          <footer className="admin-footer">
            <span>© {new Date().getFullYear()} InternalHub. All rights reserved.</span>
            <span><ShieldCheck size={14} /> Secure Admin Portal</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
