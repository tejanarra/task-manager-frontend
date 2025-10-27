import { Link, useLocation } from "react-router-dom";
import "@/shared/styles/navbar.css";

interface NavbarProps {
  theme: string;
  toggleTheme: () => void;
  user?: {
    firstName?: string;
    lastName?: string;
    avatar?: string | null;
  } | null;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, user }) => {
  const location = useLocation();

  const isOnProfile =
    location.pathname === "/profile-overview" ||
    location.pathname === "/edit-profile";

  const avatarLink = isOnProfile ? "/tasks" : "/profile-overview";
  const isHome = location.pathname === "/tasks";

  return (
    <>
      <nav
        className={`navbar ${
          theme === "dark" ? "navbar-dark bg-black" : "navbar-light bg-light"
        } shadow-sm`}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <Link className="navbar-brand" to="/">
            Task Manager
          </Link>

          <ul className="navbar-nav d-flex flex-row align-items-center gap-2">
            <li className="nav-item">
              <button onClick={toggleTheme} className="btn" aria-label="Toggle Theme">
                {theme === "dark" ? (
                  <i className="bi bi-sun-fill text-light"></i>
                ) : (
                  <i className="bi bi-moon-fill"></i>
                )}
              </button>
            </li>

            {!user ? (
              <>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className={`nav-link ${location.pathname === "/login" ? "active" : ""}`}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/register"
                    className={`nav-link ${location.pathname === "/register" ? "active" : ""}`}
                  >
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/tasks" className="btn" aria-label="Task Home">
                    <i
                      className={`bi ${
                        isHome ? "bi-house-fill" : "bi-house"
                      } ${theme === "dark" ? "text-light" : "text-dark"}`}
                      style={{ fontSize: "1.4rem" }}
                    ></i>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link to={avatarLink} style={{ textDecoration: "none" }}>
                    {user.avatar ? (
                      <img src={user.avatar} alt="Profile" className="profile-avatar" />
                    ) : (
                      <div className="profile-placeholder-avatar">
                        {user.firstName?.[0]?.toUpperCase()}
                        {user.lastName?.[0]?.toUpperCase()}
                      </div>
                    )}
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

      <div className="navbar-spacer" />
    </>
  );
};

export default Navbar;
