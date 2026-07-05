import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import "../styles/Navbar.css";
function Navbar() {

  const role = sessionStorage.getItem("role");
const logout = () => {

  sessionStorage.clear();
  localStorage.clear();

  window.location.href = "/";

};
  const handleLogout = () => {

  sessionStorage.clear();

  localStorage.removeItem("doctorId");
  localStorage.removeItem("doctorName");
  localStorage.removeItem("patientId");
  localStorage.removeItem("patientName");

  window.location.href = "/";
};

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">

      <div className="container">

        <Link
          className="navbar-brand"
          to="/"
        >
          Mini Sushrut
        </Link>

        <div className="navbar-nav ms-auto">

          {!role && (
            <>
              <Link
                className="nav-link"
                to="/doctor/login"
              >
                Doctor Login
              </Link>

              <Link
                className="nav-link"
                to="/doctor/register"
              >
                Doctor Register
              </Link>

              <Link
                className="nav-link"
                to="/patient/login"
              >
                Patient Login
              </Link>

              <Link
                className="nav-link"
                to="/patient/register"
              >
                Patient Register
              </Link>
            </>
          )}

          {role === "doctor" && (
            <>
              <Link
                className="nav-link"
                to="/doctor/dashboard"
              >
                Dashboard
              </Link>

              <Link
                className="nav-link"
                to="/create-slot"
              >
                Create Slot
              </Link>

              <Link
                className="nav-link"
                to="/doctor/appointments"
              >
                Appointments
              </Link>

              <Link
                className="nav-link"
                to="/doctor/history"
              >
                History
              </Link>

              <Link
                className="nav-link"
                to="/doctor/profile"
              >
                Profile
              </Link>
            </>
          )}

          {role === "patient" && (
            <>
              <Link
                className="nav-link"
                to="/patient/dashboard"
              >
                Dashboard
              </Link>

              <Link
                className="nav-link"
                to="/search-doctors"
              >
                Search Doctors
              </Link>

              <Link
                className="nav-link"
                to="/book-appointment"
              >
                Book Appointment
              </Link>

              <Link
                className="nav-link"
                to="/patient/history"
              >
                History
              </Link>

              <Link
                className="nav-link"
                to="/patient/profile"
              >
                Profile
              </Link>
              <Link
 className="nav-link"
 to="/patient/prescriptions"
>
 Prescriptions
</Link>
            </>
          )}
<DarkModeToggle />
          {role && (
            <button
              className="btn btn-danger ms-3"
              onClick={logout}
            >
              Logout
            </button>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;