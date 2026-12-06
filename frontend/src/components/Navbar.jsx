
import "./Navbar.css";

function Navbar() {
  // Récupérer les informations de l'utilisateur connecté
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Récupérer son nom
  const userName =
    user.name ||
    user.username ||
    user.fullName ||
    user.email?.split("@")[0] ||
    "User";

  const firstLetter = userName.charAt(0).toUpperCase();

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
          <div className="profile-avatar">{firstLetter}</div>

          <div className="profile-info">
            <span className="profile-name">{userName}</span>
            <span className="profile-role">User</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
