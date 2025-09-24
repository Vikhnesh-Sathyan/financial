const Navbar = ({ darkMode, setDarkMode, onLogout }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo">💰 Finance Tracker</span>
      </div>
      <div className="navbar-right">
        {user && (
          <span className="user-info">
            👤 {user.name} ({user.email})
          </span>
        )}
        <button
          className="nav-btn dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
        <button className="nav-btn logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};
