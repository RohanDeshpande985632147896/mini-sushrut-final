import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";
function ResetPassword() {

  const { token } = useParams();

  const [password, setPassword] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post(
      "http://localhost:5000/api/password/reset-password",
      {
        token,
        password
      }
    )
    .then((res) => {

      toast.success(
        res.data.message
      );

      window.location.href = "/";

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

          <h2>Reset Password</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="New Password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
            />

            <button
              className="btn btn-primary"
            >
              Save Password
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default ResetPassword;