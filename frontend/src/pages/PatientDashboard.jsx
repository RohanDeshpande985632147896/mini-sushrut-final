import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

import { FaUser } from "react-icons/fa";
function PatientDashboard() {

  const [data, setData] = useState({});

  useEffect(() => {

    axios.get(
      "http://localhost:5000/api/dashboard/patient",
      {
        headers: {
          authorization:
            sessionStorage.getItem("patientToken"),
        },
      }
    )
    .then((res) => {
      setData(res.data);
    });

  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2>
  <FaUser /> Patient Dashboard
</h2>

        <div className="row">

          <div className="col-md-3">
            <div className="card bg-primary text-white p-3 shadow">
              <h5>Total</h5>
              <h2>{data.totalAppointments || 0}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card bg-success text-white p-3 shadow">
              <h5>Completed</h5>
              <h2>{data.completed || 0}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card bg-warning p-3 shadow">
              <h5>Upcoming</h5>
              <h2>{data.upcoming || 0}</h2>
            </div>
          </div>
<BackButton />
          <div className="col-md-3">
            <div className="card bg-danger text-white p-3 shadow">
              <h5>Cancelled</h5>
              <h2>{data.cancelled || 0}</h2>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default PatientDashboard;