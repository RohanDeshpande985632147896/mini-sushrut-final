import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaHospitalUser } from "react-icons/fa6";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import BackButton from "../components/BackButton";
import "../styles/PatientLogin.css";

function PatientLogin() {

const [patientId, setPatientId] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);

const [errors, setErrors] = useState({});

const validateLogin = () => {

let newErrors = {};

if (!patientId.trim()) {
  newErrors.patientId = "Patient ID is required";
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
  "http://localhost:5000/api/patients/login",
  {
    patientId,
    password
  }
)
.then((res) => {

  sessionStorage.setItem(
    "patientToken",
    res.data.token
  );

  sessionStorage.setItem(
    "role",
    "patient"
  );

  localStorage.setItem(
    "patientId",
    res.data.patientId
  );

  localStorage.setItem(
    "patientName",
    res.data.patientName
  );

  setPatientId("");
  setPassword("");
  setErrors({});

  toast.success(
    "Login Successfully"
  );

  window.location.href =
    "/patient/dashboard";

})
.catch(() => {

  toast.error(
    "Invalid Patient ID or Password"
  );

});

};

return (
<> <Navbar />

  <div className="patient-login-page">

    <div className="patient-login-card">

      <div className="patient-login-icon">
        <FaHospitalUser />
      </div>

      <h2>Patient Login</h2>

      <form onSubmit={handleLogin}>

        <input
          className={`form-control mb-1 ${
            errors.patientId
            ? "border border-danger"
            : ""
          }`}
          placeholder="Enter Patient ID"
          value={patientId}
          onChange={(e)=>
            setPatientId(e.target.value)
          }
        />

        {
          errors.patientId &&
          <div className="text-danger small mb-2">
            {errors.patientId}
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
          className="btn btn-success patient-login-btn mt-3"
        >
          Login
        </button>

        <div className="forgot-link">
          <Link to="/patient/forgot-password">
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

export default PatientLogin;
