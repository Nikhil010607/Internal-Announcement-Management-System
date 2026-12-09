
import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  LayoutDashboard,
  Megaphone,
  Search,
  LogOut,
  CalendarDays,
  Clock3,
  Grid2X2,
  List,
  ArrowUpDown,
  X,
  Menu,
  UserRound,
  ShieldCheck,
  RefreshCw,
  ChevronRight,
  FileText,
  Sparkles,
} from "lucide-react";

import API from "../services/api";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError("");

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
          "Unable to load announcements. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const filteredAnnouncements = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    const results = announcements.filter((announcement) => {
      const title = (announcement.title || "").toLowerCase();
      const description = (announcement.description || "").toLowerCase();

      return title.includes(search) || description.includes(search);
    });

    return [...results].sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      }

      if (sortBy === "expiry") {
        return new Date(a.expiryDate) - new Date(b.expiryDate);
      }

      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [announcements, searchTerm, sortBy]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };
  const handleAnnouncementsClick = () => {
  setSidebarOpen(false);

  document.getElementById("employee-announcements")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getExpiryStatus = (date) => {
    const expiry = new Date(date);
    const today = new Date();
    const difference = Math.ceil(
      (expiry.setHours(0, 0, 0, 0) -
        new Date(today.setHours(0, 0, 0, 0))) /
        (1000 * 60 * 60 * 24)
    );

    if (difference <= 2) {
      return { label: "Expiring soon", type: "urgent" };
    }

    return { label: "Active", type: "active" };
  };

  return (
    <div className="employee-layout">
      {sidebarOpen && (
        <div
          className="employee-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`employee-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="employee-brand">
          <div className="employee-brand-icon">
            <Bell size={23} />
          </div>
          <div>
            <h2>INTERNAL<span>HUB</span></h2>
            <p>EMPLOYEE WORKSPACE</p>
          </div>
        </div>

        <div className="employee-nav-label">WORKSPACE</div>

        <nav className="employee-navigation">
          <div className="employee-nav-item active">
            <LayoutDashboard size={19} />
            <span>Overview</span>
          </div>

          <button
            type="button"
            className="employee-nav-item"
            onClick={handleAnnouncementsClick}
            style={{
              width: "100%",
              border: "none",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "inherit",
           }}
        >
           <Megaphone size={19} />
           <span>Announcements</span>
           <span className="employee-nav-count">{announcements.length}</span>
        </button>
        </nav>

        <div className="employee-sidebar-bottom">
          <div className="employee-security-card">
            <ShieldCheck size={20} />
            <div>
              <strong>Secure Workspace</strong>
              <p>Your account is protected</p>
            </div>
          </div>

          <button className="employee-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>

          <div className="employee-sidebar-footer">
            InternalHub © 2026
          </div>
        </div>
      </aside>

      <div className="employee-main">
        <header className="employee-topbar">
          <button
            className="employee-mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle navigation"
          >
            <Menu size={22} />
          </button>

          <div className="employee-breadcrumb">
            Workspace <ChevronRight size={15} /> <strong>Overview</strong>
          </div>

          <div className="employee-topbar-right">
            <div className="employee-notification-icon">
              <Bell size={19} />
              {announcements.length > 0 && (
                <span className="employee-notification-dot" />
              )}
            </div>

            <div className="employee-user-profile">
              <div className="employee-avatar">
                {(user.name || "E").charAt(0).toUpperCase()}
              </div>
              <div className="employee-user-details">
                <strong>{user.name || "Employee"}</strong>
                <span>Employee Account</span>
              </div>
            </div>
          </div>
        </header>

        <main className="employee-content">
          <section className="employee-welcome">
            <div>
              <div className="employee-eyebrow">
                <Sparkles size={15} /> YOUR COMPANY WORKSPACE
              </div>

              <h1>
                Welcome back, {user.name?.split(" ")[0] || "Employee"}!
              </h1>

              <p>
                Stay informed. Stay connected. Everything important, all in
                one place.
              </p>
            </div>

            <div className="employee-welcome-illustration">
              <div className="employee-welcome-icon">
                <Megaphone size={38} />
              </div>
              <div className="employee-welcome-orbit orbit-one" />
              <div className="employee-welcome-orbit orbit-two" />
            </div>
          </section>

          <section className="employee-stats">
            <div className="employee-stat-card">
              <div className="employee-stat-icon blue">
                <Megaphone size={21} />
              </div>
              <div>
                <span>Available announcements</span>
                <h2>{announcements.length}</h2>
              </div>
            </div>

            <div className="employee-stat-card">
              <div className="employee-stat-icon purple">
                <Search size={21} />
              </div>
              <div>
                <span>Search results</span>
                <h2>{filteredAnnouncements.length}</h2>
              </div>
            </div>

            <div className="employee-stat-card">
              <div className="employee-stat-icon green">
                <ShieldCheck size={21} />
              </div>
              <div>
                <span>Account status</span>
                <h2 className="employee-stat-active">Active</h2>
              </div>
            </div>
          </section>

          <section
            className="employee-announcements-section"
            id="employee-announcements"
          >
            <div className="employee-section-heading">
              <div>
                <div className="employee-section-eyebrow">
                  <FileText size={15} /> COMPANY UPDATES
                </div>
                <h2>Latest Announcements</h2>
                <p>Discover the latest news and updates from your organization.</p>
              </div>

              <button
                className="employee-refresh-button"
                onClick={fetchAnnouncements}
                disabled={loading}
              >
                <RefreshCw size={16} className={loading ? "refresh-spin" : ""} />
                Refresh
              </button>
            </div>

            <div className="employee-toolbar">
              <div className="employee-search-box">
                <Search size={19} />
                <input
                  type="text"
                  placeholder="Search by announcement title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    className="employee-clear-search"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              <div className="employee-toolbar-actions">
                <div className="employee-sort-control">
                  <ArrowUpDown size={17} />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort announcements"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="expiry">Expiry date</option>
                  </select>
                </div>

                <div className="employee-view-toggle">
                  <button
                    className={viewMode === "grid" ? "selected" : ""}
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                  >
                    <Grid2X2 size={18} />
                  </button>
                  <button
                    className={viewMode === "list" ? "selected" : ""}
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                  >
                    <List size={19} />
                  </button>
                </div>
              </div>
            </div>

            {loading && (
              <div className="employee-loading">
                <div className="employee-loader" />
                <h3>Loading announcements</h3>
                <p>Getting the latest updates for you...</p>
              </div>
            )}

            {error && !loading && (
              <div className="employee-error">
                <p>{error}</p>
                <button onClick={fetchAnnouncements}>Try again</button>
              </div>
            )}

            {!loading && !error && announcements.length === 0 && (
              <div className="employee-empty-state">
                <div className="employee-empty-icon">
                  <Megaphone size={32} />
                </div>
                <h3>No announcements yet</h3>
                <p>
                  There are currently no active announcements. Check back
                  later for company updates.
                </p>
              </div>
            )}

            {!loading &&
              !error &&
              announcements.length > 0 &&
              filteredAnnouncements.length === 0 && (
                <div className="employee-empty-state">
                  <div className="employee-empty-icon">
                    <Search size={32} />
                  </div>
                  <h3>No matching announcements</h3>
                  <p>Try another search term to find what you are looking for.</p>
                  <button onClick={() => setSearchTerm("")}>Clear search</button>
                </div>
              )}

            {!loading && !error && filteredAnnouncements.length > 0 && (
              <div
                className={`employee-announcement-grid ${
                  viewMode === "list" ? "list-view" : ""
                }`}
              >
                {filteredAnnouncements.map((announcement, index) => {
                  const expiryStatus = getExpiryStatus(
                    announcement.expiryDate
                  );

                  return (
                    <article
                      className="employee-announcement-card"
                      key={announcement._id}
                      style={{ animationDelay: `${index * 70}ms` }}
                    >
                      <div className="employee-card-top">
                        <div className="employee-card-icon">
                          <Megaphone size={21} />
                        </div>

                        <span className={`employee-status ${expiryStatus.type}`}>
                          <span />
                          {expiryStatus.label}
                        </span>
                      </div>

                      <div className="employee-card-body">
                        <h3>{announcement.title}</h3>
                        <p>{announcement.description}</p>
                      </div>

                      <div className="employee-card-footer">
                        <div className="employee-expiry-info">
                          <CalendarDays size={16} />
                          <span>
                            Expires {formatDate(announcement.expiryDate)}
                          </span>
                        </div>

                        <button
                          className="employee-read-more"
                          onClick={() =>
                            setSelectedAnnouncement(announcement)
                          }
                        >
                          Read details <ChevronRight size={16} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="employee-page-footer">
            <span>© 2026 InternalHub. All rights reserved.</span>
            <span>
              <ShieldCheck size={14} /> Secure Employee Portal
            </span>
          </footer>
        </main>
      </div>

      {selectedAnnouncement && (
        <div
          className="employee-modal-backdrop"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="employee-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="employee-modal-header">
              <div className="employee-modal-icon">
                <Megaphone size={23} />
              </div>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="employee-modal-label">COMPANY ANNOUNCEMENT</div>
            <h2>{selectedAnnouncement.title}</h2>
            <p className="employee-modal-description">
              {selectedAnnouncement.description}
            </p>

            <div className="employee-modal-date">
              <Clock3 size={18} />
              <div>
                <span>Announcement expiry date</span>
                <strong>{formatDate(selectedAnnouncement.expiryDate)}</strong>
              </div>
            </div>

            <button
              className="employee-modal-close-button"
              onClick={() => setSelectedAnnouncement(null)}
            >
              Close announcement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;
