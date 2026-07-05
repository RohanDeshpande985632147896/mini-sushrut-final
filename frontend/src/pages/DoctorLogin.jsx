import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaUserMd, FaEye, FaEyeSlash } from "react-icons/fa";
import BackButton from "../components/BackButton";
import "../styles/DoctorLogin.css";

function DoctorLogin() {

  const [doctorId, setDoctorId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const validateLogin = () => {

    let newErrors = {};

    if (!doctorId.trim()) {
      newErrors.doctorId = "Doctor ID is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {

    e.preventDefault();

    if (!validateLogin()) return;

    axios.post(
      "http://localhost:5000/api/doctors/login",
      {
        doctorId,
        password
      }
    )
    .then((res) => {

      sessionStorage.setItem(
        "doctorToken",
        res.data.token
      );

      sessionStorage.setItem(
        "role",
        "doctor"
      );

      localStorage.setItem(
        "doctorId",
        res.data.doctorId
      );

      localStorage.setItem(
        "doctorName",
        res.data.doctorName
      );

      setDoctorId("");
      setPassword("");
      setErrors({});

      toast.success(
        "Login Successful"
      );

      window.location.href =
        "/doctor/dashboard";

    })
    .catch(() => {

      toast.error(
        "Invalid Doctor ID or Password"
      );

    });

  };

  return (
    <>
      <Navbar />

      <div className="patient-login-page">

        <div className="patient-login-card">

          <div className="patient-login-icon">
            <FaUserMd />
          </div>

          <h2>Doctor Login</h2>

          <form onSubmit={handleLogin}>

            <input
              className={`form-control mb-1 ${
                errors.doctorId
                ? "border border-danger"
                : ""
              }`}
              placeholder="Enter Doctor ID"
              value={doctorId}
              onChange={(e)=>
                setDoctorId(e.target.value)
              }
            />

            {
              errors.doctorId &&
              <div className="text-danger small mb-2">
                {errors.doctorId}
              </div>
            }

            <div className="password-wrapper">

              <input
                className={`form-control ${
                  errors.password
                  ? "border border-danger"
                  : ""
                }`}
                type={
                  showPassword
                  ? "text"
                  : "password"
                }
                placeholder="Enter Password"
                value={password}
                onChange={(e)=>
                  setPassword(e.target.value)
                }
              />

              <span
                className="password-icon"
                onClick={()=>
                  setShowPassword(!showPassword)
                }
              >
                {
                  showPassword
                  ? <FaEyeSlash />
                  : <FaEye />
                }
              </span>

            </div>

            {
              errors.password &&
              <div className="text-danger small mt-1">
                {errors.password}
              </div>
            }

            <button
              className="btn btn-primary patient-login-btn mt-3"
            >
              Login
            </button>

            <div className="forgot-link">
              <Link to="/doctor/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <BackButton />

          </form>

        </div>

      </div>
    </>
  );
}

export default DoctorLogin;