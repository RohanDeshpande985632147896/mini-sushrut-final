
import Navbar from "../components/Navbar";
import {
  FaUserMd,
  FaCalendarCheck,
  FaHospital,
  FaHeartbeat,
  FaUsers,
  FaShieldAlt
} from "react-icons/fa";

import "../styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero-section">

        <div className="hero-overlay">

          <h1>🏥 Mini Sushrut</h1>

          <h3>
            Smart Healthcare Appointment System
          </h3>

          <p>
            Book appointments with trusted doctors
            anytime and anywhere.
          </p>

          <div className="hero-buttons">

            <a
              href="/patient/register"
              className="btn btn-light btn-lg"
            >
              Get Started
            </a>

            <a
              href="/search-doctors"
              className="btn btn-outline-light btn-lg"
            >
              Find Doctors
            </a>

          </div>

        </div>

      </section>

      <section className="stats-section">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <div className="stat-card">
                <h2>100+</h2>
                <p>Doctors</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>1000+</h2>
                <p>Patients</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>24/7</h2>
                <p>Support</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>99%</h2>
                <p>Satisfaction</p>
              </div>
            </div>

          </div>

        </div>

      </section>

      <section className="container py-5">

        <h2 className="section-title">
          Our Services
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card">
              <FaUserMd
                size={50}
                className="feature-icon"
              />
              <h4>Expert Doctors</h4>
              <p>
                Connect with experienced
                specialists.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <FaCalendarCheck
                size={50}
                className="feature-icon"
              />
              <h4>Easy Booking</h4>
              <p>
                Book appointments in seconds.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <FaHospital
                size={50}
                className="feature-icon"
              />
              <h4>Hospitals</h4>
              <p>
                Access healthcare facilities
                quickly.
              </p>
            </div>
          </div>

        </div>

      </section>

      <section className="why-us">

        <div className="container">

          <h2 className="section-title">
            Why Choose Mini Sushrut?
          </h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="why-card">
                <FaHeartbeat size={45}/>
                <h4>Healthcare First</h4>
                <p>
                  Focused on patient wellbeing.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-card">
                <FaUsers size={45}/>
                <h4>Trusted Network</h4>
                <p>
                  Verified doctors and patients.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-card">
                <FaShieldAlt size={45}/>
                <h4>Secure Platform</h4>
                <p>
                  Protected data and privacy.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

      <footer className="footer">

        <h3>Mini Sushrut</h3>

        <p>
          Smart Healthcare Appointment System
        </p>

        <p>
          © 2026 All Rights Reserved
        </p>

      </footer>
    </>
  );
}

export default Home;

