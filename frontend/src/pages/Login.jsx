
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Bell,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Megaphone,
  Users,
  Sparkles,
} from "lucide-react";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setMessageType("");

      const response = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage("Login successful!");
      setMessageType("success");

      if (response.data.user.role === "EMPLOYEE") {
        navigate("/employee-dashboard");
      } else if (response.data.user.role === "ADMIN") {
        navigate("/admin-dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to sign in. Please check your credentials."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background-shape shape-one"></div>
      <div className="login-background-shape shape-two"></div>

      <div className="login-layout">

        {/* LEFT BRANDING SECTION */}
        <section className="login-showcase">
          <div className="showcase-brand">
            <div className="brand-icon">
              <Bell size={25} />
            </div>
            <span>
              INTERNAL<span className="brand-highlight">HUB</span>
            </span>
          </div>

          <div className="showcase-content">
            <div className="showcase-tag">
              <Sparkles size={15} />
              SMART COMMUNICATION PLATFORM
            </div>

            <h1>
              Stay informed.
              <br />
              Stay <span>connected.</span>
            </h1>

            <p>
              One central place for important announcements,
              company updates and organizational communication.
            </p>

            <div className="showcase-features">
              <div className="showcase-feature">
                <div className="feature-icon">
                  <Megaphone size={19} />
                </div>
                <div>
                  <h3>Centralized Announcements</h3>
                  <p>All important updates in one place.</p>
                </div>
              </div>

              <div className="showcase-feature">
                <div className="feature-icon">
                  <Users size={19} />
                </div>
                <div>
                  <h3>Role-Based Access</h3>
                  <p>A dedicated experience for every user.</p>
                </div>
              </div>

              <div className="showcase-feature">
                <div className="feature-icon">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h3>Secure Access</h3>
                  <p>Protected authentication and user access.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-footer">
            © 2026 InternalHub. All rights reserved.
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}
        <section className="login-form-section">
          <div className="login-card">

            <div className="mobile-brand">
              <div className="brand-icon">
                <Bell size={23} />
              </div>
              <span>
                INTERNAL<span className="brand-highlight">HUB</span>
              </span>
            </div>

            <div className="login-welcome">
              <span className="welcome-label">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>
                Enter your credentials to access your workspace.
              </p>
            </div>

            <form onSubmit={handleLogin}>

              <div className="form-group">
                <label htmlFor="login-email">Email address</label>

                <div className="input-wrapper">
                  <Mail size={19} className="input-icon" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="password-label-row">
                  <label htmlFor="login-password">Password</label>
                </div>

                <div className="input-wrapper">
                  <LockKeyhole size={19} className="input-icon" />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {message && (
                <div className={`login-alert ${messageType}`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="login-spinner"></span>
                    Signing you in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            {/* REGISTER LINK */}
            <div
              style={{
                textAlign: "center",
                marginTop: "20px",
                fontSize: "14px",
                color: "#64748b",
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{
                  color: "#2563eb",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                Create an account
              </Link>
            </div>

            <div className="login-security">
              <ShieldCheck size={17} />
              <span>Your connection is protected and secure.</span>
            </div>

            <div className="login-bottom">
              <p>Internal Announcement Management System</p>
              <span>ADMIN & EMPLOYEE PORTAL</span>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default Login;
