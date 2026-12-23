import API_URL from "../api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    sessionStorage.removeItem("adminToken");

    try {
      const response = await axios.post(
        API_URL + "/api/auth/login",
        { email, password }
      );

      const token = response.data.token;

      if (!token) {
        throw new Error("Token missing");
      }

      await axios.get(
        API_URL + "/api/admin/me",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      sessionStorage.setItem("adminToken", token);
      navigate("/admin", { replace: true });

    } catch (error) {
      if (error.response?.status === 403) {
        setMessage("Admin access only.");
      } else if (error.response?.status === 401) {
        setMessage("Invalid email or password.");
      } else {
        setMessage("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">

      <div className="admin-login-intro">
        <h1>HomeEase</h1>
        <h2>Manage your business with confidence.</h2>

        <p>
          Manage customers, bookings and home services
          from one administration workspace.
        </p>
      </div>

      <div className="admin-login-card">

        <h1>Admin Login</h1>
        <p>Sign in to your administration workspace.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="admin-input">
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="admin-input">
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {message && (
            <p className="admin-login-error">
              {message}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <Link to="/">Back to Home</Link>

      </div>
    </main>
  );
}

export default AdminLogin;