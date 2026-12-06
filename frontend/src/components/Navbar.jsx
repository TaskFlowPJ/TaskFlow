
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-heading">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your productivity overview.</p>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <span className="search-icon">S</span>
          <input
            type="text"
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />
        </div>

        <div className="navbar-profile">
          <div className="profile-avatar">M</div>
          <div className="profile-info">
            <span className="profile-name">Molka</span>
            <span className="profile-role">User</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
