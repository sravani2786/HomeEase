import API_URL from "../api";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  LayoutDashboard, CalendarDays, Users, Wrench,
  BarChart3, Bell, Settings, LogOut, Search,
  Download, RefreshCw, Sun, Moon, Clock,
  CheckCircle2, XCircle, Activity, ShieldCheck, Menu, X
} from "lucide-react";

import "../admin.css";

const API = API_URL + "/api/admin";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Bookings", icon: CalendarDays },
  { name: "Customers", icon: Users },
  { name: "Services", icon: Wrench },
  { name: "Analytics", icon: BarChart3 },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings }
];

const statusColors = {
  PENDING: "#f59e0b",
  CONFIRMED: "#2563eb",
  IN_PROGRESS: "#8b5cf6",
  COMPLETED: "#10b981",
  CANCELLED: "#ef4444",
  REJECTED: "#64748b"
};

const transitions = {
  PENDING: ["CONFIRMED", "REJECTED"],
  CONFIRMED: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["COMPLETED"]
};

function Admin() {

  const navigate = useNavigate();

  const [page, setPage] = useState("Overview");
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [admin, setAdmin] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [dark, setDark] = useState(
    () => localStorage.getItem("adminTheme") === "dark"
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  }, [navigate]);

  const loadDashboard = useCallback(async () => {

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      logout();
      return;
    }

    setLoading(true);
    setError("");

    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    try {

      const [dashboardResponse, adminResponse] =
        await Promise.all([
          axios.get(`${API}/dashboard`, config),
          axios.get(`${API}/me`, config)
        ]);

      setBookings(
        [...dashboardResponse.data.bookings]
          .sort((a, b) => b.id - a.id)
      );

      setCustomers(dashboardResponse.data.customers);
      setAdmin(adminResponse.data);

    } catch (err) {

      if ([401, 403].includes(err.response?.status)) {
        logout();
      } else {
        setError("Unable to load dashboard.");
      }

    } finally {
      setLoading(false);
    }

  }, [logout]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    localStorage.setItem(
      "adminTheme", dark ? "dark" : "light"
    );
  }, [dark]);

  const openPage = (name) => {
    setPage(name);
    setSearch("");
    setFilter("ALL");
    setSelectedId(null);
    setSidebarOpen(false);
  };

  const updateStatus = async (id, status) => {

    if (!status) return;

    if (!window.confirm(
      `Change booking status to ${status}?`
    )) return;

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      logout();
      return;
    }

    setUpdating(id);
    setMessage("");
    setError("");

    try {

      const response = await axios.put(
        `${API}/bookings/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBookings(previous =>
        previous.map(booking =>
          booking.id === id
            ? { ...booking, status: response.data.status }
            : booking
        )
      );

      setMessage(`Booking #${id} updated successfully.`);

    } catch (err) {

      if ([401, 403].includes(err.response?.status)) {
        logout();
      } else {
        setError("Status update failed. Please refresh.");
      }

    } finally {
      setUpdating(null);
    }
  };

  const count = status =>
    bookings.filter(b => b.status === status).length;

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
      color: "blue"
    },
    {
      label: "Pending",
      value: count("PENDING"),
      icon: Clock,
      color: "orange"
    },
    {
      label: "Active Services",
      value: count("CONFIRMED") + count("IN_PROGRESS"),
      icon: Activity,
      color: "purple"
    },
    {
      label: "Completed",
      value: count("COMPLETED"),
      icon: CheckCircle2,
      color: "green"
    },
    {
      label: "Cancelled / Rejected",
      value: count("CANCELLED") + count("REJECTED"),
      icon: XCircle,
      color: "red"
    },
    {
      label: "Customers",
      value: customers.length,
      icon: Users,
      color: "teal"
    }
  ];

  const filteredBookings = bookings.filter(b => {

    const matchesSearch = [
      b.id, b.name, b.email, b.service, b.phone
    ].some(value =>
      String(value ?? "").toLowerCase()
        .includes(search.toLowerCase())
    );

    return matchesSearch &&
      (filter === "ALL" || b.status === filter);
  });

  const filteredCustomers = customers.filter(c =>
    `${c.name} ${c.email} ${c.phone ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const serviceMap = new Map();

  bookings.forEach(b => {
    serviceMap.set(
      b.service,
      (serviceMap.get(b.service) || 0) + 1
    );
  });

  const serviceCounts = [...serviceMap.entries()]
    .sort((a, b) => b[1] - a[1]);

  const dateMap = new Map();

  bookings.forEach(b => {
    dateMap.set(
      b.date, (dateMap.get(b.date) || 0) + 1
    );
  });

  const dateCounts = [...dateMap.entries()]
    .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
    .slice(-7);

  const selectedBooking =
    bookings.find(b => b.id === selectedId);

  const downloadReport = () => {

    const records =
      page === "Bookings" ? filteredBookings : bookings;

    const rows = [
      ["ID", "Name", "Service", "Date", "Time", "Status"],
      ...records.map(b => [
        b.id, b.name, b.service,
        b.date, b.time, b.status
      ])
    ];

    const safeCell = value => {
      let text = String(value ?? "");

      if (/^\s*[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const csv = rows.map(
      row => row.map(safeCell).join(",")
    ).join("\n");

    const blob = new Blob(
      [csv], { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "homeease-report.csv";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const renderStats = () => (
    <div className="admin-stats-grid">

      {stats.map(stat => {
        const Icon = stat.icon;

        return (
          <div className="admin-stat" key={stat.label}>

            <div className={`admin-stat-icon ${stat.color}`}>
              <Icon size={24} />
            </div>

            <p>{stat.label}</p>
            <h2>{stat.value}</h2>

          </div>
        );
      })}

    </div>
  );

  const renderCharts = () => (
    <div className="admin-charts">

      <section className="admin-panel">
        <h3>Booking Distribution</h3>
        <p className="admin-muted">Booking status overview</p>

        <div className="admin-distribution">

          {Object.entries(statusColors).map(
            ([status, color]) => (

              <div className="admin-chart-row" key={status}>

                <div className="admin-chart-label">
                  <span>{status.replaceAll("_", " ")}</span>
                  <strong>{count(status)}</strong>
                </div>

                <div className="admin-progress-track">
                  <div style={{
                    background: color,
                    width: `${bookings.length
                      ? count(status) / bookings.length * 100
                      : 0}%`
                  }} />
                </div>

              </div>

            )
          )}

        </div>
      </section>

      <section className="admin-panel">
        <h3>Scheduled Appointments</h3>
        <p className="admin-muted">Bookings by appointment date</p>

        <div className="admin-bar-chart">

          {dateCounts.map(([date, total]) => (

            <div className="admin-bar-column" key={date}>

              <strong>{total}</strong>

              <div
                className="admin-chart-bar"
                style={{
                  height: `${total /
                    Math.max(...dateCounts.map(d => d[1]))
                    * 145}px`
                }}
              />

              <small>{String(date).slice(5)}</small>

            </div>

          ))}

          {dateCounts.length === 0 && (
            <p>No bookings available.</p>
          )}

        </div>
      </section>

    </div>
  );

  const renderBookingTable = (records, actions = false) => (

    <div className="admin-table-wrapper">

      <table className="admin-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Appointment</th>
            <th>Status</th>
            {actions && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>

          {records.map(b => (

            <tr key={b.id}>

              <td>#{b.id}</td>

              <td>
                <div className="admin-person">

                  <div className="admin-avatar">
                    {b.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{b.name}</strong>
                    <small>{b.email}</small>
                  </div>

                </div>
              </td>

              <td>{b.service}</td>

              <td>
                {b.date}
                <small>{b.time}</small>
              </td>

              <td>
                <span className={
                  `admin-status ${b.status.toLowerCase()}`
                }>
                  {b.status.replaceAll("_", " ")}
                </span>
              </td>

              {actions && (
                <td>

                  <div className="admin-actions">

                    <button
                      className="admin-outline-btn"
                      onClick={() => setSelectedId(b.id)}
                    >
                      Details
                    </button>

                    {(transitions[b.status] || []).length > 0 && (

                      <select
                        value=""
                        disabled={updating !== null}
                        onChange={e =>
                          updateStatus(b.id, e.target.value)
                        }
                      >

                        <option value="">
                          {updating === b.id
                            ? "Updating..." : "Update Status"}
                        </option>

                        {transitions[b.status].map(status => (

                          <option key={status} value={status}>
                            {status.replaceAll("_", " ")}
                          </option>

                        ))}

                      </select>

                    )}

                  </div>

                </td>
              )}

            </tr>

          ))}

          {records.length === 0 && (
            <tr>
              <td colSpan={actions ? 6 : 5}>
                No bookings found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );

  const renderServices = () => (

    <div className="admin-services-grid">

      {serviceCounts.map(([service, total]) => (

        <section className="admin-panel" key={service}>

          <div className="admin-stat-icon blue">
            <Wrench size={24} />
          </div>

          <h3>{service}</h3>

          <div className="admin-service-count">
            {total}
          </div>

          <p className="admin-muted">Total bookings</p>

          <div className="admin-progress-track">
            <div style={{
              background: "#2563eb",
              width: `${total / bookings.length * 100}%`
            }} />
          </div>

          <button
            className="admin-outline-btn"
            onClick={() => {
              openPage("Bookings");
              setSearch(service);
            }}
          >
            View Bookings
          </button>

        </section>

      ))}

      {serviceCounts.length === 0 && (
        <p>No service bookings available.</p>
      )}

    </div>
  );

  return (

    <div className={`he-admin ${dark ? "dark" : ""}`}>

      <aside className={
        `admin-sidebar ${sidebarOpen ? "open" : ""}`
      }>

        <div className="admin-brand">

          <ShieldCheck size={32} />

          <div>
            <strong>HomeEase</strong>
            <small>Administration</small>
          </div>

        </div>

        <nav className="admin-navigation">

          {navigation.map(item => {
            const Icon = item.icon;

            return (

              <button
                key={item.name}
                className={page === item.name ? "active" : ""}
                onClick={() => openPage(item.name)}
              >

                <Icon size={20} />

                {item.name}

                {item.name === "Notifications" &&
                  count("PENDING") > 0 && (

                    <small className="admin-nav-count">
                      {count("PENDING")}
                    </small>

                  )}

              </button>

            );
          })}

        </nav>

        <div className="admin-sidebar-bottom">

          <div className="admin-profile">

            <div className="admin-avatar">
              {admin?.name?.charAt(0) || "A"}
            </div>

            <div>
              <strong>{admin?.name || "Admin"}</strong>
              <small>Administrator</small>
            </div>

          </div>

          <button onClick={logout}>
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>

      <main className="admin-main">

        <header className="admin-topbar">

          <button
            className="admin-icon-btn admin-mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={23} />
          </button>

          <div className="admin-heading">
            <h2>{page}</h2>
            <small>HomeEase Administration</small>
          </div>

          <div className="admin-toolbar">

            <button
              className="admin-icon-btn"
              aria-label="Refresh"
              onClick={loadDashboard}
              disabled={loading || updating !== null}
            >
              <RefreshCw size={20} />
            </button>

            <button
              className="admin-icon-btn"
              aria-label="Change theme"
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              className="admin-icon-btn"
              aria-label="Notifications"
              onClick={() => openPage("Notifications")}
            >
              <Bell size={20} />
            </button>

            <div className="admin-avatar">
              {admin?.name?.charAt(0) || "A"}
            </div>

          </div>

        </header>

        <div className="admin-content">

          {loading && <p>Loading dashboard...</p>}

          {message && (
            <div className="admin-alert success">{message}</div>
          )}

          {error && (
            <div className="admin-alert error">{error}</div>
          )}

          {!loading && admin && (

            <>

              {page === "Overview" && (

                <>

                  <div className="admin-welcome">

                    <div>

                      <h1>Welcome back, {admin.name}!</h1>

                      <p>
                        You have {count("PENDING")}
                        {" "}pending service requests.
                      </p>

                    </div>

                    <button onClick={() => openPage("Bookings")}>
                      Manage Bookings
                    </button>

                  </div>

                  {renderStats()}

                  {renderCharts()}

                  <section className="admin-panel">

                    <div className="admin-section-heading">

                      <h3>Recent Bookings</h3>

                      <button
                        className="admin-outline-btn"
                        onClick={() => openPage("Bookings")}
                      >
                        View All
                      </button>

                    </div>

                    {renderBookingTable(bookings.slice(0, 5))}

                  </section>

                </>

              )}

              {page === "Bookings" && (

                <section className="admin-panel">

                  <div className="admin-section-heading">

                    <h3>Manage Bookings</h3>

                    <button
                      className="admin-primary-btn"
                      onClick={downloadReport}
                    >
                      <Download size={18} /> Export CSV
                    </button>

                  </div>

                  <div className="admin-filters">

                    <div className="admin-search">

                      <Search size={20} />

                      <input
                        placeholder="Search bookings..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />

                    </div>

                    <select
                      value={filter}
                      onChange={e => setFilter(e.target.value)}
                    >

                      <option value="ALL">All Statuses</option>

                      {Object.keys(statusColors).map(status => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}

                    </select>

                  </div>

                  {renderBookingTable(filteredBookings, true)}

                </section>

              )}

              {page === "Customers" && (

                <section className="admin-panel">

                  <h3>Registered Customers ({customers.length})</h3>

                  <div className="admin-filters">

                    <div className="admin-search">

                      <Search size={20} />

                      <input
                        placeholder="Search customers..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />

                    </div>

                  </div>

                  <div className="admin-table-wrapper">

                    <table className="admin-table">

                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Role</th>
                        </tr>
                      </thead>

                      <tbody>

                        {filteredCustomers.map(c => (

                          <tr key={c.id}>
                            <td>#{c.id}</td>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.phone || "—"}</td>
                            <td>{c.role}</td>
                          </tr>

                        ))}

                        {filteredCustomers.length === 0 && (
                          <tr>
                            <td colSpan={5}>No customers found.</td>
                          </tr>
                        )}

                      </tbody>

                    </table>

                  </div>

                </section>

              )}

              {page === "Services" && renderServices()}

              {page === "Analytics" && (

                <>

                  {renderStats()}
                  {renderCharts()}
                  {renderServices()}

                  <button
                    className="admin-primary-btn"
                    onClick={downloadReport}
                  >
                    <Download size={20} />
                    Download Report
                  </button>

                </>

              )}

              {page === "Notifications" && (

                <section className="admin-panel">

                  <h3>Pending Service Requests</h3>

                  {bookings.filter(
                    b => b.status === "PENDING"
                  ).map(b => (

                    <div className="admin-notification" key={b.id}>

                      <div className="admin-stat-icon orange">
                        <Bell size={22} />
                      </div>

                      <div>
                        <strong>{b.service} — Booking #{b.id}</strong>
                        <p>{b.name} requested a service.</p>
                        <small>Appointment: {b.date}</small>
                      </div>

                      <button
                        className="admin-outline-btn"
                        onClick={() => {
                          openPage("Bookings");
                          setSelectedId(b.id);
                        }}
                      >
                        Review
                      </button>

                    </div>

                  ))}

                  {count("PENDING") === 0 && (
                    <p>No pending requests.</p>
                  )}

                </section>

              )}

              {page === "Settings" && (

                <section className="admin-panel">

                  <h3>Administrator Profile</h3>

                  <div className="admin-profile-settings">

                    <div className="admin-avatar large">
                      {admin.name.charAt(0)}
                    </div>

                    <div>
                      <h2>{admin.name}</h2>
                      <p>{admin.email}</p>
                      <p>Role: {admin.role}</p>
                    </div>

                  </div>

                  <h3>Appearance</h3>

                  <button
                    className="admin-outline-btn"
                    onClick={() => setDark(!dark)}
                  >
                    {dark
                      ? "Switch to Light Mode"
                      : "Switch to Dark Mode"}
                  </button>

                </section>

              )}

            </>

          )}

        </div>

      </main>

      {selectedBooking && (

        <div className="admin-modal-overlay">

          <section
            className="admin-modal admin-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Booking details"
          >

            <div className="admin-section-heading">

              <h2>Booking #{selectedBooking.id}</h2>

              <button
                className="admin-icon-btn"
                aria-label="Close"
                onClick={() => setSelectedId(null)}
              >
                <X size={22} />
              </button>

            </div>

            <p><strong>Service:</strong> {selectedBooking.service}</p>
            <p><strong>Customer:</strong> {selectedBooking.name}</p>
            <p><strong>Email:</strong> {selectedBooking.email}</p>
            <p><strong>Phone:</strong> {selectedBooking.phone}</p>
            <p><strong>Date:</strong> {selectedBooking.date}</p>
            <p><strong>Time:</strong> {selectedBooking.time}</p>
            <p><strong>Address:</strong> {selectedBooking.address}</p>
            <p><strong>Description:</strong> {selectedBooking.description}</p>
            <p><strong>Status:</strong> {selectedBooking.status}</p>

          </section>

        </div>

      )}

    </div>

  );
}

export default Admin;