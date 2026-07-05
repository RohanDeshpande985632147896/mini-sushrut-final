import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { FaUserMd, FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/DoctorRegister.css";

function DoctorRegister() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    doctorName: "",
    specialization: "",
    experience: "",
    hospitalAddress: "",
    city: "",
    state: "",
    country: "",
    email: "",
    phone: "",
    password: "",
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

    if (!formData.doctorName.trim()) {
      newErrors.doctorName = "Doctor name is required";
    }

    if (!formData.specialization.trim()) {
      newErrors.specialization = "Specialization is required";
    }

    if (!formData.experience) {
      newErrors.experience = "Experience is required";
    }

    if (!formData.hospitalAddress.trim()) {
      newErrors.hospitalAddress = "Hospital address is required";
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

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be minimum 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    axios
      .post(
        "http://localhost:5000/api/doctors/register",
        formData
      )
      .then((res) => {
        alert(
          `Doctor Registered Successfully\nDoctor ID: ${res.data.doctorId}`
        );

        setFormData({
          doctorName: "",
          specialization: "",
          experience: "",
          hospitalAddress: "",
          city: "",
          state: "",
          country: "",
          email: "",
          phone: "",
          password: "",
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

      <div className="doctor-register-page">
        <div className="doctor-register-card">
          <div className="doctor-register-icon">
            <FaUserMd />
          </div>

          <h2>Doctor Registration</h2>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control"
              name="doctorName"
              placeholder="Enter Doctor Name"
              value={formData.doctorName}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.doctorName}
            </small>

            <input
              className="form-control"
              name="specialization"
              placeholder="Enter Specialization"
              value={formData.specialization}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.specialization}
            </small>

            <input
              className="form-control"
              name="experience"
              type="number"
              placeholder="Enter Experience (Years)"
              value={formData.experience}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.experience}
            </small>

            <input
              className="form-control"
              name="hospitalAddress"
              placeholder="Enter Hospital Address"
              value={formData.hospitalAddress}
              onChange={handleChange}
            />
            <small className="error-text">
              {errors.hospitalAddress}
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
                  showPassword ? "text" : "password"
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
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>

            <small className="error-text">
              {errors.password}
            </small>

            <button
              type="submit"
              className="btn doctor-register-btn"
            >
              Register Doctor
            </button>

            <BackButton />
          </form>
        </div>
      </div>
    </>
  );
}

export default DoctorRegister;