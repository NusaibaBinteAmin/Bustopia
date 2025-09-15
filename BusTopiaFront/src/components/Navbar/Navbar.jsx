import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/apiCall";
import { toast } from 'react-toastify';

export function Navbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logoutUser();
      sessionStorage.removeItem('user');
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed: " + error.message);
    }
  }

  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <button
          data-mdb-collapse-init
          className="navbar-toggler"
          type="button"
          data-mdb-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fas fa-bars"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <Link
            className="navbar-brand mt-2 mt-lg-0 d-flex align-items-center"
            to="/"
          >
            <i
              className="bi bi-bus-front fs-4 me-2"
              style={{ color: "#ff6219" }}
            ></i>
            <span className="fw-bold" style={{ color: "#ff6219" }}>
              Bustopia
            </span>
          </Link>

          <ul className="navbar-nav me-2 mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
          </ul>

          <ul className="navbar-nav me-2 mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Profile
              </Link>
            </li>
          </ul>

          <ul className="navbar-nav me-2 mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Buy Ticket
              </Link>
            </li>
          </ul>

          <ul className="navbar-nav me-2 mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Cancel Ticket
              </Link>
            </li>
          </ul>

          <ul className="navbar-nav me-2 mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Verify Ticket
              </Link>
            </li>
          </ul>

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Reviews
              </Link>
            </li>
          </ul>
        </div>

        <div className="d-flex align-items-center">
          <span className="me-3 text-dark">{user.name || "User"}</span>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
} 