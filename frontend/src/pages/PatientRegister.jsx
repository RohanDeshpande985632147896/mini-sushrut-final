import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { FaHospitalUser, FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/PatientRegister.css";

function PatientRegister() {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    city: "",
    state: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = "Patient Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be minimum 6 characters";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validate()) return;

    axios
      .post(
        "http://localhost:5000/api/patients/register",
        formData
      )
      .then((res) => {

        alert(
          `Patient Registered Successfully\nPatient ID: ${res.data.patientId}`
        );

        setFormData({
          patientName: "",
          email: "",
          phone: "",
          password: "",
          address: "",
          city: "",
          state: "",
          country: "",
        });

        setErrors({});
      })
      .catch((err) => {

        alert(
          err.response?.data?.message ||
          "Registration Failed"
        );

      });
  };

  return (
    <>
      <Navbar />

      <div className="patient-register-page">

        <div className="patient-register-card">

          <div className="patient-register-icon">
            <FaHospitalUser />
          </div>

          <h2>Patient Registration</h2>

          <form onSubmit={handleSubmit}>

            <input
              className="form-control"
              name="patientName"
              placeholder="Enter Patient Name"
              value={formData.patientName}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.patientName}
            </small>

            <input
              className="form-control"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.email}
            </small>

            <input
              className="form-control"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.phone}
            </small>

            <div className="password-wrapper">

              <input
                className="form-control"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
              />

              <span
                className="password-icon"
                onClick={() =>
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

            <small className="error-text">
              {errors.password}
            </small>

            <input
              className="form-control"
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.address}
            </small>

            <input
              className="form-control"
              name="city"
              placeholder="Enter City"
              value={formData.city}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.city}
            </small>

            <input
              className="form-control"
              name="state"
              placeholder="Enter State"
              value={formData.state}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.state}
            </small>

            <input
              className="form-control"
              name="country"
              placeholder="Enter Country"
              value={formData.country}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.country}
            </small>

            <button
              type="submit"
              className="btn patient-register-btn"
            >
              Register Patient
            </button>

            <BackButton />

          </form>

        </div>

      </div>
    </>
  );
}

export default PatientRegister;