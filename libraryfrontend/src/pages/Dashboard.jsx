import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function LibraryDashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const uname = localStorage.getItem("username");
    if (!token) navigate("/");
    else setUsername(uname);
  }, [navigate]);

  return (
    <div className="dashboard-grid">
      <header className="header">Welcome to Library Management System 🏛️</header>

      <aside className="sidebar">
        <h3>📘 Menu</h3>
        <ul>
          <li>Books</li>
          <li>Members</li>
          <li>Borrowed Books</li>
          <li>Returns</li>
          <li>Fines</li>
        </ul>
      </aside>

      <main className="content">
        <h2>Hello, {username} 👋</h2>
        <p>This is your library dashboard overview.</p>

        <div className="cards">
          <div className="card">📚 500 Books</div>
          <div className="card">🧑‍🤝‍🧑 150 Members</div>
          <div className="card">📖 120 Borrowed</div>
          <div className="card">💰 Total Fines: ₹12,000</div>
        </div>
      </main>
    </div>
  );
}
