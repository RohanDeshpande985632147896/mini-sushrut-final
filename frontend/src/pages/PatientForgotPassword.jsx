import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";
function PatientForgotPassword() {

  const [email, setEmail] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post(
      "http://localhost:5000/api/password/forgot-password",
      {
        email,
        role: "patient"
      }
    )
    .then((res) => {
      toast.success(res.data.message);
    })
    .catch((err) => {
      toast.error(
        err.response?.data?.message
      );
    });

  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="search-box">

          <h2>Patient Forgot Password</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
            />

            <button
              className="btn btn-success"
            >
              Send Reset Link
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default PatientForgotPassword;