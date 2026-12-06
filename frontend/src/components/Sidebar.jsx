
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log out?"
    );

    if (confirmLogout) {
      // Supprimer les informations de connexion
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Retourner vers Login
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">T</div>
        <span>Task Flow</span>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MENU</p>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="sidebar-link">
            <span className="nav-icon">D</span>
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tasks" className="sidebar-link">
            <span className="nav-icon">T</span>
            <span>All Tasks</span>
          </NavLink>

          <NavLink to="/completed" className="sidebar-link">
            <span className="nav-icon">C</span>
            <span>Completed</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-divider"></div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <span className="nav-icon">L</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
