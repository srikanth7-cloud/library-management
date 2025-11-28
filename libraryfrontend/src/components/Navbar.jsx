import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = !!localStorage.getItem("token"); // ✅ converts to true/false

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  // Hide Dashboard/Logout on login or signup page
  const isAuthPage =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h1>📚 Library Management</h1>
      </div>

      <ul className="nav-links">
        {!isLoggedIn && (
          <>
            <li>
              <Link to="/" className="nav-link">Login</Link>
            </li>
            <li>
              <Link to="/signup" className="nav-link register-btn">Register</Link>
            </li>
          </>
        )}

        {isLoggedIn && !isAuthPage && (
          <>
            <li>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            </li>
            <li>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
