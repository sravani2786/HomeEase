import { useState } from "react";
import { Link } from "react-router-dom";

import {
  House,
  Wrench,
  Zap,
  Sparkles,
  Snowflake,
  Hammer,
  PaintRoller,
  Car,
  Bike,
  Search,
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Clock,
  CheckCircle2,
  CalendarDays,
  ClipboardList,
  X
} from "lucide-react";

import heroImage from "../assets/pexels-kindelmedia-8486928.jpg";
import "../home.css";

function Home() {

  const [search, setSearch] = useState("");

  const loggedIn = Boolean(
    sessionStorage.getItem("token")
  );

  const services = [
    {
      icon: Zap,
      name: "Electrician",
      description: "Electrical repairs, switches, lights and wiring.",
      color: "orange"
    },
    {
      icon: Wrench,
      name: "Plumbing",
      bookingName: "Plumber",
      description: "Pipe repairs, water leakage and tap installation.",
      color: "blue"
    },
    {
      icon: Sparkles,
      name: "Home Cleaning",
      description: "Professional cleaning for your home.",
      color: "green"
    },
    {
      icon: Snowflake,
      name: "AC Repair",
      description: "Air conditioner maintenance and repairs.",
      color: "cyan"
    },
    {
      icon: Hammer,
      name: "Carpentry",
      bookingName: "Carpenter",
      description: "Furniture repairs and wooden fittings.",
      color: "purple"
    },
    {
      icon: PaintRoller,
      name: "Painting",
      description: "Interior and exterior home painting.",
      color: "pink"
    },
    {
      icon: Car,
      name: "Car Cleaning",
      description: "Car washing, interior cleaning and exterior polishing.",
      color: "blue"
    },
    {
      icon: Bike,
      name: "Bike Washing",
      description: "Professional two-wheeler washing and cleaning.",
      color: "green"
    }
  ];

  const steps = [
    {
      icon: Search,
      title: "Choose a Service",
      description: "Find the right service for your needs."
    },
    {
      icon: CalendarDays,
      title: "Schedule Appointment",
      description: "Select your preferred date and time."
    },
    {
      icon: ClipboardList,
      title: "Track Your Booking",
      description: "Follow your service status in My Bookings."
    }
  ];

  const filteredServices = services.filter(service =>
    `${service.name} ${service.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const getBookingLink = (service) => {

    if (!loggedIn) return "/login";

    return `/booking?service=${encodeURIComponent(
      service.bookingName || service.name
    )}`;
  };

  const handleSearch = (e) => {

    e.preventDefault();

    document.getElementById("home-services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (

    <div className="he-home" id="home">

      {/* Navigation */}

      <header className="he-home-navbar">

        <Link to="/" className="he-home-brand">

          <div className="he-brand-icon">
            <House size={26} />
          </div>

          Home<span>Ease</span>

        </Link>

        <nav className="he-home-navlinks">

          <Link to="/">Home</Link>

          <a href="#home-services">Services</a>

          <a href="#how-it-works">How It Works</a>

          <Link to="/admin/login">Admin Login</Link>

        </nav>

        <div className="he-home-nav-actions">

          {loggedIn ? (

            <Link
              className="he-primary-btn"
              to="/dashboard"
            >
              Dashboard <ArrowRight size={17} />
            </Link>

          ) : (

            <>

              <Link
                className="he-login-link"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="he-primary-btn"
                to="/register"
              >
                Get Started <ArrowRight size={17} />
              </Link>

            </>

          )}

        </div>

      </header>

      {/* Hero Section */}

      <section className="he-home-hero">

        <div className="he-hero-content">

          <p className="he-hero-kicker">
            <House size={18} /> Home service booking
          </p>

          <h1>

            <span
              style={{
                display: "block",
                color: "#0f172a"
              }}
            >
              Your home.
            </span>

            <span
              style={{
                display: "block",
                color: "#2563eb"
              }}
            >
              Your time.
            </span>

            <span
              style={{
                display: "block",
                color: "#0f172a"
              }}
            >
              Our services.
            </span>

          </h1>

          <p className="he-hero-description">

            Book electricians, plumbers, cleaners,
            car cleaning, bike washing and more.
            Schedule your services at your convenience
            with HomeEase.

          </p>

          <form
            className="he-home-search"
            onSubmit={handleSearch}
          >

            <Search size={22} />

            <input
              type="search"
              aria-label="Search services"
              placeholder="What service do you need?"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <button type="submit">
              Search
            </button>

          </form>

          <div className="he-hero-actions">

            <a
              className="he-primary-btn"
              href="#home-services"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>

            <Link
              className="he-outline-btn"
              to={loggedIn ? "/my-bookings" : "/login"}
            >
              Track Booking
            </Link>

          </div>

        </div>

        <div className="he-hero-image">

          <img
            src={heroImage}
            alt="Home maintenance professional"
          />

          <div className="he-hero-floating">

            <div className="he-floating-icon">
              <CalendarCheck size={25} />
            </div>

            <div>
              <strong>Easy Online Booking</strong>
              <p>Choose your preferred time</p>
            </div>

          </div>

        </div>

      </section>

      {/* Platform Features */}

      <section className="he-benefits">

        <div>

          <CalendarCheck size={30} />

          <div>
            <h3>Easy Booking</h3>
            <p>Schedule your services online</p>
          </div>

        </div>

        <div>

          <ShieldCheck size={30} />

          <div>
            <h3>Account Access</h3>
            <p>Sign in to manage your bookings</p>
          </div>

        </div>

        <div>

          <Clock size={30} />

          <div>
            <h3>Booking Tracking</h3>
            <p>View your latest booking status</p>
          </div>

        </div>

      </section>

      {/* Services Section */}

      <section
        className="he-services-section"
        id="home-services"
      >

        <div className="he-section-heading">

          <h2>Explore Our Services</h2>

          <p>
            Home maintenance, cleaning and vehicle care
            at your doorstep.
          </p>

        </div>

        {search && (

          <div className="he-search-results">

            <span>
              {filteredServices.length} services found
              for "{search}"
            </span>

            <button onClick={() => setSearch("")}>
              <X size={16} /> Clear
            </button>

          </div>

        )}

        <div className="he-services-grid">

          {filteredServices.map(service => {

            const Icon = service.icon;

            return (

              <article
                className="he-service-card"
                key={service.name}
              >

                <div
                  className={`he-service-icon ${service.color}`}
                >
                  <Icon size={32} />
                </div>

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <Link
                  className="he-service-link"
                  to={getBookingLink(service)}
                >
                  {loggedIn ? "Book Now" : "Sign in to Book"}

                  <ArrowRight size={18} />

                </Link>

              </article>

            );
          })}

        </div>

        {filteredServices.length === 0 && (

          <div className="he-empty-services">

            <Search size={36} />

            <h3>No services found</h3>

            <p>Try another service name.</p>

            <button
              className="he-primary-btn"
              onClick={() => setSearch("")}
            >
              Show All Services
            </button>

          </div>

        )}

      </section>

      {/* How It Works */}

      <section
        className="he-how-section"
        id="how-it-works"
      >

        <div className="he-section-heading">

          <h2>How HomeEase Works</h2>

          <p>
            Book and manage your service appointments
            in three simple steps.
          </p>

        </div>

        <div className="he-steps-grid">

          {steps.map(step => {

            const Icon = step.icon;

            return (

              <article
                className="he-step-card"
                key={step.title}
              >

                <div className="he-step-icon">
                  <Icon size={30} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>

            );

          })}

        </div>

      </section>

      {/* Call to Action */}

      <section className="he-home-cta">

        <div>

          <CheckCircle2 size={34} />

          <h2>Need a Service Today?</h2>

          <p>
            Find the service you need and schedule
            your appointment with HomeEase.
          </p>

        </div>

        <Link
          className="he-white-btn"
          to={loggedIn ? "/dashboard" : "/register"}
        >

          {loggedIn
            ? "Book a Service"
            : "Create Your Account"}

          <ArrowRight size={20} />

        </Link>

      </section>

      {/* Footer */}

      <footer className="he-home-footer">

        <div className="he-footer-main">

          <div className="he-footer-about">

            <h2>HomeEase</h2>

            <p>
              Your smart platform for home maintenance,
              cleaning and vehicle care services.
            </p>

          </div>

          <div>

            <h3>Quick Links</h3>

            <Link to="/">Home</Link>

            <a href="#home-services">Services</a>

            <a href="#how-it-works">How It Works</a>

          </div>

          <div>

            <h3>Account</h3>

            <Link to="/login">Customer Login</Link>

            <Link to="/register">Register</Link>

            <Link to="/admin/login">Admin Login</Link>

          </div>

        </div>

        <div className="he-footer-bottom">

          © {new Date().getFullYear()} HomeEase.
          All rights reserved.

        </div>

      </footer>

    </div>

  );
}

export default Home;