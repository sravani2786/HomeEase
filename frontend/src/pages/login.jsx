import API_URL from "../api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  House,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CalendarCheck,
  Loader2,
  ShieldCheck
} from "lucide-react";

import loginImage from "../assets/pexels-kindelmedia-8486928.jpg";
import "../login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    if (loading) return;

    setMessage("");
    setLoading(true);

    try {

      const response = await axios.post(
        API_URL + "/api/auth/login",
        {
          email: email.trim(),
          password
        }
      );

      const token = response.data.token;

      if (!token) {

        setMessage("Authentication token not received.");

        return;
      }

      sessionStorage.setItem("token", token);

      navigate("/dashboard", { replace: true });

    } catch (error) {

      if (error.response?.status === 401) {

        setMessage("Invalid email or password.");

      } else {

        setMessage("Login failed. Please try again.");

      }

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="hl-page">

      <section className="hl-visual">

        <img
          className="hl-background-image"
          src={loginImage}
          alt="Home maintenance professional"
        />

        <div className="hl-overlay"></div>

        <Link to="/" className="hl-brand">

          <div className="hl-brand-icon">
            <House size={28} />
          </div>

          HomeEase

        </Link>

        <div className="hl-visual-content">

          <div className="hl-visual-label">

            <CalendarCheck size={19} />

            Home Service Booking

          </div>

          <h1>

            A better way to care for your home.

          </h1>

          <p>

            From home repairs to vehicle care,
            book the services you need and manage
            every appointment in one place.

          </p>

          <div className="hl-visual-features">

            <span>

              <CalendarCheck size={20} />

              Online Booking

            </span>

            <span>

              <ShieldCheck size={20} />

              Account Management

            </span>

          </div>

        </div>

      </section>

      <main className="hl-main">

        <Link className="hl-back" to="/">

          <ArrowLeft size={18} />

          Back to Home

        </Link>

        <div className="hl-login-panel">

          <div className="hl-login-icon">

            <House size={30} />

          </div>

          <h1>Welcome back.</h1>

          <p className="hl-subtitle">

            Sign in to manage your HomeEase bookings.

          </p>

          <form onSubmit={handleLogin}>

            <div className="hl-field">

              <label htmlFor="hl-email">

                Email Address

              </label>

              <div className="hl-input">

                <Mail size={21} />

                <input
                  id="hl-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />

              </div>

            </div>

            <div className="hl-field">

              <label htmlFor="hl-password">

                Password

              </label>

              <div className="hl-input">

                <LockKeyhole size={21} />

                <input
                  id="hl-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="hl-eye"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(value => !value)
                  }
                >

                  {showPassword

                    ? <EyeOff size={20} />

                    : <Eye size={20} />}

                </button>

              </div>

            </div>

            {message && (

              <div className="hl-error" role="alert">

                {message}

              </div>

            )}

            <button
              type="submit"
              className="hl-submit"
              disabled={loading}
            >

              {loading ? (

                <>

                  <Loader2
                    size={20}
                    className="hl-spinner"
                  />

                  Signing In...

                </>

              ) : (

                <>

                  Sign In

                  <ArrowRight size={20} />

                </>

              )}

            </button>

          </form>

          <div className="hl-register">

            <p>New to HomeEase?</p>

            <Link to="/register">

              Create an Account

              <ArrowRight size={17} />

            </Link>

          </div>

          <div className="hl-divider"></div>

          <p className="hl-admin">

            Administrator?{" "}

            <Link to="/admin/login">

              Admin Login

            </Link>

          </p>

        </div>

        <footer className="hl-footer">

          © {new Date().getFullYear()} HomeEase.
          All rights reserved.

        </footer>

      </main>

    </div>

  );

}

export default Login;
