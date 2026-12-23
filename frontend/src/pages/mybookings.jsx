import API_URL from "../api";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  House,
  LayoutDashboard,
  ClipboardList,
  LogOut,
  Wrench,
  Search,
  RefreshCw,
  CalendarDays,
  Clock,
  MapPin,
  User,
  Phone,
  CheckCircle2,
  XCircle,
  Plus,
  Zap,
  Sparkles,
  Snowflake,
  PaintRoller,
  Hammer,
  Car,
  Bike
} from "lucide-react";

import "../dashboard.css";
import "../mybookings.css";

const serviceIcons = {
  Electrician: { icon: Zap, color: "orange" },
  Plumber: { icon: Wrench, color: "blue" },
  "Home Cleaning": { icon: Sparkles, color: "green" },
  "AC Repair": { icon: Snowflake, color: "cyan" },
  Painting: { icon: PaintRoller, color: "pink" },
  Carpenter: { icon: Hammer, color: "purple" },
  "Car Cleaning": { icon: Car, color: "blue" },
  "Bike Washing": { icon: Bike, color: "green" }
};

const stages = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED"
];

function MyBookings() {

  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [loadError, setLoadError] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const [cancellingId, setCancellingId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {

    const token = sessionStorage.getItem("token");

    if (!token) {

      navigate("/login", { replace: true });

      return;

    }

    const controller = new AbortController();

    const fetchBookings = async () => {

      try {

        const response = await axios.get(

          API_URL + "/api/bookings/my",

          {
            headers: {
              Authorization: `Bearer ${token}`
            },
            signal: controller.signal
          }

        );

        setBookings(
          [...response.data].sort(
            (a, b) => b.id - a.id
          )
        );

        setLoadError(false);
        setMessage("");

      } catch (error) {

        if (controller.signal.aborted) return;

        if (error.response?.status === 401) {

          sessionStorage.removeItem("token");

          navigate("/login", { replace: true });

        } else {

          setLoadError(true);
          setMessage("Unable to load bookings.");

        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    fetchBookings();

    return () => controller.abort();

  }, [navigate, refresh]);

  const handleRefresh = () => {

    setLoading(true);
    setMessage("");
    setLoadError(false);
    setRefresh(value => value + 1);

  };

  const handleLogout = () => {

    sessionStorage.removeItem("token");

    navigate("/login", { replace: true });

  };

  const handleCancel = async (bookingId) => {

    if (cancellingId !== null) return;

    const confirmed = window.confirm(

      `Are you sure you want to cancel booking #${bookingId}?`

    );

    if (!confirmed) return;

    const token = sessionStorage.getItem("token");

    if (!token) {

      navigate("/login", { replace: true });

      return;

    }

    setMessage("");
    setSuccess("");
    setCancellingId(bookingId);

    try {

      await axios.put(

        `${API_URL}/api/bookings/${bookingId}/cancel`,

        {},

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setBookings(previous =>

        previous.map(booking =>

          booking.id === bookingId
            ? { ...booking, status: "CANCELLED" }
            : booking

        )

      );

      setSuccess(
        `Booking #${bookingId} cancelled successfully.`
      );

    } catch (error) {

      if (error.response?.status === 401) {

        sessionStorage.removeItem("token");

        navigate("/login", { replace: true });

      } else if (error.response?.status === 409) {

        setMessage(
          "This booking cannot be cancelled. Please refresh."
        );

      } else {

        setMessage(
          "Unable to cancel booking. Please try again."
        );

      }

    } finally {

      setCancellingId(null);

    }

  };

  const filteredBookings = bookings.filter(booking => {

    const matchesSearch =

      `${booking.id} ${booking.service} ${booking.name}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesStatus =

      filter === "ALL" || booking.status === filter;

    return matchesSearch && matchesStatus;

  });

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
            to="/my-bookings"
            className="cd-nav-active"
          >
            <ClipboardList size={21} />
            My Bookings
          </Link>

          <Link to="/dashboard">
            <Wrench size={21} />
            Book Service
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

          <LogOut size={20} />

          Logout

        </button>

      </aside>

      {/* Main Content */}

      <main className="cd-main">

        <header className="cd-header">

          <div>

            <h1>My Bookings</h1>

            <p>
              Manage and track your service appointments
            </p>

          </div>

          <button
            className="cd-refresh"
            onClick={handleRefresh}
            disabled={loading || cancellingId !== null}
            title="Refresh bookings"
          >

            <RefreshCw size={20} />

          </button>

        </header>

        <div className="cd-content">

          {/* Welcome Banner */}

          <section className="mb-banner">

            <div>

              <h1>Your Service Bookings</h1>

              <p>
                View booking details, track progress
                and manage your appointments.
              </p>

            </div>

            <Link
              className="cd-white-button"
              to="/dashboard"
            >

              <Plus size={20} />

              New Booking

            </Link>

          </section>

          {/* Search and Filter */}

          <section className="mb-toolbar">

            <div className="mb-search">

              <Search size={20} />

              <input
                type="search"
                aria-label="Search bookings"
                placeholder="Search by service, name or ID..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

            </div>

            <select
              aria-label="Filter booking status"
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="mb-filter"
            >

              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="REJECTED">Rejected</option>

            </select>

          </section>

          {success && (

            <div
              className="mb-success"
              role="status"
            >

              <CheckCircle2 size={21} />

              {success}

            </div>

          )}

          {message && (

            <div
              className="mb-error"
              role="alert"
            >

              <XCircle size={21} />

              {message}

            </div>

          )}

          {loading && (

            <div className="mb-empty">

              Loading your bookings...

            </div>

          )}

          {!loading && !loadError && (

            <>

              <p className="mb-count">

                Showing {filteredBookings.length} of{" "}
                {bookings.length} bookings

              </p>

              {filteredBookings.length === 0 && (

                <div className="mb-empty">

                  <ClipboardList size={45} />

                  <h2>No bookings found</h2>

                  <p>

                    {bookings.length === 0

                      ? "Book your first service today."

                      : "Try another search or status filter."}

                  </p>

                  {bookings.length === 0 ? (

                    <Link
                      className="mb-primary"
                      to="/dashboard"
                    >

                      Explore Services

                    </Link>

                  ) : (

                    <button
                      className="mb-primary"
                      onClick={() => {

                        setSearch("");
                        setFilter("ALL");

                      }}
                    >

                      Clear Filters

                    </button>

                  )}

                </div>

              )}

              {/* Booking Cards */}

              <section className="mb-grid">

                {filteredBookings.map(booking => {

                  const serviceInfo =

                    serviceIcons[booking.service] ||

                    { icon: Wrench, color: "blue" };

                  const Icon = serviceInfo.icon;

                  const currentStage =

                    stages.indexOf(booking.status);

                  return (

                    <article
                      className="mb-card"
                      key={booking.id}
                    >

                      <div className="mb-card-header">

                        <div
                          className={`cd-icon ${serviceInfo.color}`}
                        >

                          <Icon size={27} />

                        </div>

                        <div className="mb-card-title">

                          <h2>{booking.service}</h2>

                          <p>Booking #{booking.id}</p>

                        </div>

                        <span
                          className={`cd-status ${
                            (booking.status || "UNKNOWN")
                              .toLowerCase()
                          }`}
                        >

                          {(booking.status || "UNKNOWN")
                            .replaceAll("_", " ")}

                        </span>

                      </div>

                      {/* Appointment Details */}

                      <div className="mb-appointment">

                        <div>

                          <CalendarDays size={21} />

                          <span>

                            <small>Service Date</small>

                            <strong>{booking.date}</strong>

                          </span>

                        </div>

                        <div>

                          <Clock size={21} />

                          <span>

                            <small>Time</small>

                            <strong>

                              {booking.time}

                            </strong>

                          </span>

                        </div>

                      </div>

                      {/* Customer Details */}

                      <div className="mb-details">

                        <div className="mb-detail-row">

                          <User size={19} />

                          <div>

                            <small>Customer Name</small>

                            <p>{booking.name}</p>

                          </div>

                        </div>

                        <div className="mb-detail-row">

                          <Phone size={19} />

                          <div>

                            <small>Phone Number</small>

                            <p>{booking.phone}</p>

                          </div>

                        </div>

                        <div className="mb-detail-row">

                          <MapPin size={19} />

                          <div>

                            <small>Service Address</small>

                            <p>{booking.address}</p>

                          </div>

                        </div>

                        <div className="mb-detail-row">

                          <ClipboardList size={19} />

                          <div>

                            <small>Service Requirements</small>

                            <p>{booking.description}</p>

                          </div>

                        </div>

                      </div>

                      {/* Booking Status Tracker */}

                      {currentStage >= 0 && (

                        <div className="mb-tracker">

                          <h3>Booking Progress</h3>

                          <div className="mb-progress">

                            {stages.map((stage, index) => (

                              <div
                                className={`mb-stage ${
                                  index <= currentStage
                                    ? "mb-stage-done"
                                    : ""
                                }`}
                                key={stage}
                              >

                                <div className="mb-stage-circle">

                                  {index < currentStage

                                    ? <CheckCircle2 size={16} />

                                    : index + 1}

                                </div>

                                <span>

                                  {stage.replaceAll("_", " ")}

                                </span>

                              </div>

                            ))}

                          </div>

                        </div>

                      )}

                      {/* Cancel Action */}

                      <div className="mb-card-actions">

                        {booking.status === "PENDING" && (

                          <button
                            className="mb-cancel"
                            disabled={
                              cancellingId !== null || loading
                            }
                            onClick={() =>
                              handleCancel(booking.id)
                            }
                          >

                            <XCircle size={18} />

                            {cancellingId === booking.id

                              ? "Cancelling..."

                              : "Cancel Booking"}

                          </button>

                        )}

                        {booking.status === "CANCELLED" && (

                          <div className="mb-closed">

                            <XCircle size={18} />

                            Booking cancelled

                          </div>

                        )}

                        {booking.status === "REJECTED" && (

                          <div className="mb-closed">

                            <XCircle size={18} />

                            Booking rejected

                          </div>

                        )}

                        {booking.status === "COMPLETED" && (

                          <div className="mb-completed">

                            <CheckCircle2 size={18} />

                            Service completed successfully

                          </div>

                        )}

                      </div>

                    </article>

                  );

                })}

              </section>

            </>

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

export default MyBookings;