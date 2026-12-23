import API_URL from "../api";
import { useState } from "react";
import {
  Link,
  useSearchParams,
  useNavigate
} from "react-router-dom";

import axios from "axios";

import {
  House,
  LayoutDashboard,
  ClipboardList,
  LogOut,
  CalendarDays,
  CalendarCheck,
  Clock,
  MapPin,
  User,
  Phone,
  Wrench,
  ArrowLeft,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

import "../dashboard.css";
import "../booking.css";

function Booking() {

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const service = searchParams.get("service") || "";

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    address: "",
    description: ""
  });

  const today = new Date();

  const minDate =
    `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(
      today.getDate()
    ).padStart(2, "0")}`;

  const handleLogout = () => {

    sessionStorage.removeItem("token");

    navigate("/login", { replace: true });

  };

  const handleChange = (e) => {

    setForm(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));

  };

  const handleBooking = async (e) => {

    e.preventDefault();

    if (loading || receipt) return;

    setMessage("");

    const token = sessionStorage.getItem("token");

    if (!token) {

      navigate("/login", { replace: true });

      return;

    }

    if (!service) {

      setMessage("Please select a service.");

      return;

    }

    const appointment = new Date(
      `${form.date}T${form.time}`
    );

    if (
      Number.isNaN(appointment.getTime()) ||
      appointment.getTime() <= Date.now()
    ) {

      setMessage("Please choose a future date and time.");

      return;

    }

    setLoading(true);

    try {

      const response = await axios.post(

        API_URL + "/api/bookings",

        {
          service,
          ...form
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setReceipt({
        id: response.data.bookingId,
        status: response.data.status
      });

    } catch (error) {

      const status = error.response?.status;

      if (status === 401) {

        sessionStorage.removeItem("token");

        navigate("/login", { replace: true });

      } else if (status === 403) {

        setMessage("Access denied. Please login again.");

      } else if (status === 400) {

        setMessage("Please check your booking details.");

      } else {

        setMessage("Booking failed. Please try again.");

      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="cd-page">

      {/* Sidebar */}

      <aside className="cd-sidebar">

        <Link to="/" className="cd-brand">

          <div className="cd-brand-icon">
            <House size={25} />
          </div>

          <div>

            <h2>HomeEase</h2>

            <p>Customer Portal</p>

          </div>

        </Link>

        <nav className="cd-navigation">

          <Link to="/dashboard">
            <LayoutDashboard size={21} />
            Dashboard
          </Link>

          <Link
            to="/dashboard#customer-services"
            className="cd-nav-active"
          >
            <Wrench size={21} />
            Book Service
          </Link>

          <Link to="/my-bookings">
            <ClipboardList size={21} />
            My Bookings
          </Link>

          <Link to="/">
            <House size={21} />
            Home
          </Link>

        </nav>

        <button
          className="cd-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} /> Logout
        </button>

      </aside>

      {/* Main Content */}

      <main className="cd-main">

        <header className="cd-header">

          <div>

            <h1>Book a Service</h1>

            <p>Schedule your service appointment</p>

          </div>

        </header>

        <div className="cd-content">

          <Link
            className="cb-back"
            to="/dashboard"
          >

            <ArrowLeft size={18} />

            Back to Dashboard

          </Link>

          {!service ? (

            <div className="cb-panel">

              <h2>Please select a service</h2>

              <p>
                Choose a service from your dashboard.
              </p>

              <Link
                className="cb-primary"
                to="/dashboard"
              >
                Explore Services
              </Link>

            </div>

          ) : receipt ? (

            <section
              className="cb-success"
              role="status"
            >

              <div className="cb-success-icon">

                <CheckCircle2 size={45} />

              </div>

              <h1>Booking Successful!</h1>

              <p>
                Your service appointment request
                has been submitted.
              </p>

              <div className="cb-receipt">

                <p>
                  <strong>Booking ID:</strong> #{receipt.id}
                </p>

                <p>
                  <strong>Service:</strong> {service}
                </p>

                <p>
                  <strong>Date:</strong> {form.date}
                </p>

                <p>
                  <strong>Time:</strong> {form.time}
                </p>

                <span
                  className={`cd-status ${
                    (receipt.status || "UNKNOWN").toLowerCase()
                  }`}
                >

                  {receipt.status || "UNKNOWN"}

                </span>

              </div>

              <div className="cb-success-actions">

                <Link
                  className="cb-primary"
                  to="/my-bookings"
                >
                  View My Bookings
                  <ArrowRight size={18} />
                </Link>

                <Link
                  className="cb-secondary"
                  to="/dashboard"
                >
                  Book Another Service
                </Link>

              </div>

            </section>

          ) : (

            <div className="cb-layout">

              {/* Booking Form */}

              <section className="cb-panel">

                <div className="cb-selected-service">

                  <div className="cd-icon blue">
                    <Wrench size={28} />
                  </div>

                  <div>
                    <p>Selected Service</p>
                    <h2>{service}</h2>
                  </div>

                </div>

                <h2>Appointment Details</h2>

                <p className="cb-subtitle">

                  Enter your details to schedule
                  the service.

                </p>

                <form
                  className="cb-form"
                  onSubmit={handleBooking}
                >

                  <fieldset disabled={loading}>

                    <div className="cb-form-grid">

                      <div className="cb-field">

                        <label htmlFor="booking-name">
                          <User size={16} /> Full Name
                        </label>

                        <input
                          id="booking-name"
                          type="text"
                          name="name"
                          placeholder="Enter your full name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="cb-field">

                        <label htmlFor="booking-phone">
                          <Phone size={16} /> Phone Number
                        </label>

                        <input
                          id="booking-phone"
                          type="tel"
                          name="phone"
                          placeholder="10-digit mobile number"
                          value={form.phone}
                          onChange={handleChange}
                          pattern="[0-9]{10}"
                          maxLength={10}
                          required
                        />

                      </div>

                      <div className="cb-field">

                        <label htmlFor="booking-date">
                          <CalendarDays size={16} />
                          Service Date
                        </label>

                        <input
                          id="booking-date"
                          type="date"
                          name="date"
                          min={minDate}
                          value={form.date}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="cb-field">

                        <label htmlFor="booking-time">
                          <Clock size={16} />
                          Preferred Time
                        </label>

                        <input
                          id="booking-time"
                          type="time"
                          name="time"
                          value={form.time}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                    <div className="cb-field">

                      <label htmlFor="booking-address">
                        <MapPin size={16} /> Service Address
                      </label>

                      <textarea
                        id="booking-address"
                        name="address"
                        rows={3}
                        placeholder="House number, street, area and city"
                        value={form.address}
                        onChange={handleChange}
                        maxLength={500}
                        required
                      />

                    </div>

                    <div className="cb-field">

                      <label htmlFor="booking-description">
                        <ClipboardList size={16} />
                        Service Requirements
                      </label>

                      <textarea
                        id="booking-description"
                        name="description"
                        rows={4}
                        placeholder="Describe the service you need"
                        value={form.description}
                        onChange={handleChange}
                        maxLength={1000}
                        required
                      />

                    </div>

                    {message && (

                      <div
                        className="cb-error"
                        role="alert"
                      >
                        {message}
                      </div>

                    )}

                    <button
                      className="cb-primary cb-submit"
                      type="submit"
                      disabled={loading}
                    >

                      <CalendarCheck size={20} />

                      {loading
                        ? "Submitting Booking..."
                        : "Confirm Booking"}

                    </button>

                  </fieldset>

                </form>

              </section>

              {/* Booking Summary */}

              <aside className="cb-summary">

                <h2>Booking Summary</h2>

                <div className="cb-summary-row">

                  <Wrench size={21} />

                  <div>

                    <p>Service</p>

                    <strong>{service}</strong>

                  </div>

                </div>

                <div className="cb-summary-row">

                  <CalendarDays size={21} />

                  <div>

                    <p>Appointment Date</p>

                    <strong>
                      {form.date || "Not selected"}
                    </strong>

                  </div>

                </div>

                <div className="cb-summary-row">

                  <Clock size={21} />

                  <div>

                    <p>Appointment Time</p>

                    <strong>
                      {form.time || "Not selected"}
                    </strong>

                  </div>

                </div>

                <div className="cb-summary-row">

                  <MapPin size={21} />

                  <div>

                    <p>Service Location</p>

                    <strong>
                      {form.address || "Address not entered"}
                    </strong>

                  </div>

                </div>

                <div className="cb-notice">

                  <CalendarCheck size={22} />

                  <div>

                    <strong>Booking Confirmation</strong>

                    <p>
                      Your booking will remain pending
                      until reviewed by the administrator.
                    </p>

                  </div>

                </div>

              </aside>

            </div>

          )}

          <footer className="cd-footer">

            © {new Date().getFullYear()} HomeEase.
            All rights reserved.

          </footer>

        </div>

      </main>

    </div>

  );

}

export default Booking;