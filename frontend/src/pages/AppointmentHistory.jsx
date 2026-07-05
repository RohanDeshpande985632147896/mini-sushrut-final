import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
function AppointmentHistory() {

  const [appointments, setAppointments] =
    useState([]);

  useEffect(() => {

    axios.get(
      "http://localhost:5000/api/appointments/history",
      {
        headers: {
          authorization:
            localStorage.getItem(
              "patientToken"
            ),
        },
      }
    )
    .then((res) => {
      setAppointments(
        res.data.appointments
      );
    })
    .catch(() => {
      alert("Error");
    });

  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <BackButton />
        <h2>
          Appointment History
        </h2>

        {appointments.map((item) => (

          <div
            key={item._id}
            className="card p-3 mb-3"
          >

            <h5>
              Doctor ID:
              {" "}
              {item.doctorId}
            </h5>

            <p>
              Date:
              {" "}
              {item.date}
            </p>

            <p>
              Time:
              {" "}
              {item.startTime}
              {" - "}
              {item.endTime}
            </p>

            <p>
              Status:
              {" "}
              {item.status}
            </p>

          </div>

        ))}

      </div>
    </>
  );
}

export default AppointmentHistory;