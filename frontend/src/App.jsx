import { Link, Navigate, Route, Routes } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Dashboard from "./Dashboard";
import Footer from "./Footer";
import Home from "./Home";
import Login from "./Login";
import Pricing from "./Pricing";
import Services from "./Services";
import Training from "./Training";

export default function App() {
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  return (
    <div className="site-shell">
      <nav className="top-nav">
        <Link to="/" style={brandStyle}>DMCyberShield</Link>

        <div className="nav-links">
          {[
            ["Home", "/"],
            ["About", "/about"],
            ["Services", "/services"],
            ["Pricing", "/pricing"],
            ["Training", "/training"],
            ["Contact", "/contact"],
          ].map(([label, to]) => (
            <Link key={to} to={to} className="nav-link" style={navLinkStyle}>
              {label}
            </Link>
          ))}

          {isLoggedIn ? (
            <Link to="/dashboard" className="nav-link" style={navLinkStyle}>Dashboard</Link>
          ) : (
            <Link to="/login" className="nav-link" style={navLinkStyle}>Login</Link>
          )}
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/training" element={<Training />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

const brandStyle = {
  color: "#00ffff",
  textDecoration: "none",
  fontSize: "1.2rem",
  fontWeight: 800,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

const navLinkStyle = {
  color: "#e2e8f0",
  textDecoration: "none",
  padding: "8px 10px",
  borderRadius: "999px",
  transition: "background 0.2s ease",
};
