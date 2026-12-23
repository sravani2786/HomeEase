import API_URL from "../api";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  House,
  LayoutDashboard,
  CalendarDays,
  CalendarCheck,
  ClipboardList,
  Clock,
  CheckCircle2,
  LogOut,
  Zap,
  Wrench,
  Sparkles,
  Snowflake,
  PaintRoller,
  Hammer,
  Car,
  Bike,
  Search,
  ArrowRight,
  RefreshCw
} from "lucide-react";

import "../dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(0);

  const services = [
    {
      name: "Electrician",
      icon: Zap,
      description: "Electrical wiring and repairs",
      color: "orange"
    },
    {
      name: "Plumber",
      icon: Wrench,
      description: "Leaks, pipes and tap repairs",
      color: "blue"
    },
    {
      name: "Home Cleaning",
      icon: Sparkles,
      description: "Complete home cleaning",
      color: "green"
    },
    {
      name: "AC Repair",
      icon: Snowflake,
      description: "AC servicing and maintenance",
      color: "cyan"
    },
    {
      name: "Painting",
      icon: PaintRoller,
      description: "Interior and exterior painting",
      color: "pink"
    },
    {
      name: "Carpenter",
      icon: Hammer,
      description: "Furniture and wood repairs",
      color: "purple"
    },
    {
      name: "Car Cleaning",
      icon: Car,
      description: "Interior and exterior car cleaning",
      color: "blue"
    },
    {
      name: "Bike Washing",
      icon: Bike,
      description: "Professional two-wheeler washing",
      color: "green"
    }
  ];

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
          [...response.data].sort((a, b) => b.id - a.id)
        );

        setError("");

      } catch (err) {

        if (controller.signal.aborted) return;

        if (err.response?.status === 401) {

          sessionStorage.removeItem("token");

          navigate("/login", { replace: true });

        } else {

          setError("Unable to load bookings. Please try again.");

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

  const handleLogout = () => {

    sessionStorage.removeItem("token");

    navigate("/login", { replace: true });

  };

  const handleRefresh = () => {

    setLoading(true);
    setError("");
    setRefresh(value => value + 1);

  };

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
      color: "blue"
    },
    {
      label: "Pending",
      value: bookings.filter(
        b => b.status === "PENDING"
      ).length,
      icon: Clock,
      color: "orange"
    },
    {
      label: "Confirmed",
      value: bookings.filter(
        b => b.status === "CONFIRMED"
      ).length,
      icon: CalendarCheck,
      color: "purple"
    },
    {
      label: "Completed",
      value: bookings.filter(
        b => b.status === "COMPLETED"
      ).length,
      icon: CheckCircle2,
      color: "green"
    }
  ];

  const filteredServices = services.filter(service =>
    `${service.name} ${service.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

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

          <Link
            to="/dashboard"
            className="cd-nav-active"
          >
            <LayoutDashboard size={21} />
            Dashboard
          </Link>

          <Link to="/my-bookings">
            <ClipboardList size={21} />
            My Bookings
          </Link>

          <a href="#customer-services">
            <Wrench size={21} />
            Services
          </a>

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
            <h1>Dashboard</h1>
            <p>Manage your home service appointments</p>
          </div>

          <button
            className="cd-refresh"
            onClick={handleRefresh}
            disabled={loading}
            title="Refresh bookings"
          >
            <RefreshCw size={20} />
          </button>

        </header>

        <div className="cd-content">

          {/* Welcome Banner */}

          <section className="cd-welcome">

            <div>

              <h1>Welcome to HomeEase!</h1>

              <p>
                Your home and vehicle care services,
                all in one place.
              </p>

              <a
                className="cd-white-button"
                href="#customer-services"
              >
                Book a Service
                <ArrowRight size={19} />
              </a>

            </div>

            <House
              className="cd-welcome-icon"
              size={130}
              strokeWidth={1.2}
              aria-hidden="true"
            />

          </section>

          {/* Booking Statistics */}

          <section className="cd-stats">

            {stats.map(stat => {

              const Icon = stat.icon;

              return (

                <article
                  className="cd-stat-card"
                  key={stat.label}
                >

                  <div
                    className={`cd-icon ${stat.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <p>{stat.label}</p>

                  <h2>
                    {loading || error ? "—" : stat.value}
                  </h2>

                </article>

              );

            })}

          </section>

          {/* Available Services */}

          <section
            className="cd-services"
            id="customer-services"
          >

            <div className="cd-section-heading">

              <div>
                <h2>Available Services</h2>
                <p>Choose the service you need</p>
              </div>

              <div className="cd-search">

                <Search size={20} />

                <input
                  type="search"
                  aria-label="Search available services"
                  placeholder="Search services..."
                  value={search}
                  onChange={e =>
                    setSearch(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="cd-service-grid">

              {filteredServices.map(service => {

                const Icon = service.icon;

                return (

                  <article
                    className="cd-service-card"
                    key={service.name}
                  >

                    <div
                      className={`cd-icon ${service.color}`}
                    >
                      <Icon size={28} />
                    </div>

                    <h3>{service.name}</h3>

                    <p>{service.description}</p>

                    <Link
                      className="cd-book-button"
                      to={`/booking?service=${encodeURIComponent(
                        service.name
                      )}`}
                    >
                      Book Now
                      <ArrowRight size={17} />
                    </Link>

                  </article>

                );

              })}

            </div>

            {filteredServices.length === 0 && (

              <div className="cd-empty">
                No matching services found.
              </div>

            )}

          </section>

          {/* Recent Bookings */}

          <section className="cd-recent">

            <div className="cd-section-heading">

              <div>

                <h2>Recent Bookings</h2>

                <p>Track your latest service requests</p>

              </div>

              <Link
                className="cd-view-all"
                to="/my-bookings"
              >
                View All <ArrowRight size={18} />
              </Link>

            </div>

            {loading && (

              <div className="cd-empty">
                Loading bookings...
              </div>

            )}

            {error && !loading && (

              <div className="cd-error">

                {error}

                <button onClick={handleRefresh}>
                  Try Again
                </button>

              </div>

            )}

            {!loading && !error && bookings.length === 0 && (

              <div className="cd-empty">

                <CalendarDays size={42} />

                <h3>No bookings yet</h3>

                <p>
                  Your service bookings will appear here.
                </p>

              </div>

            )}

            {!loading && !error && bookings.length > 0 && (

              <div className="cd-table-wrapper">

                <table className="cd-table">

                  <thead>

                    <tr>
                      <th>Booking ID</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>

                  </thead>

                  <tbody>

                    {bookings.slice(0, 5).map(booking => (

                      <tr key={booking.id}>

                        <td>#{booking.id}</td>

                        <td>{booking.service}</td>

                        <td>{booking.date}</td>

                        <td>{booking.time}</td>

                        <td>

                          <span
                            className={`cd-status ${
                              (booking.status || "UNKNOWN")
                                .toLowerCase()
                            }`}
                          >

                            {(booking.status || "UNKNOWN")
                              .replaceAll("_", " ")}

                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </section>

          <footer className="cd-footer">

            © {new Date().getFullYear()} HomeEase.
            All rights reserved.

          </footer>

        </div>

      </main>

    </div>

  );

}

export default Dashboard;