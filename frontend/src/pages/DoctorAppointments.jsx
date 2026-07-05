import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";
import { FaUserMd, FaCalendarCheck } from "react-icons/fa";
import { FaHospitalUser } from "react-icons/fa6";

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/appointments/doctor", {
        headers: {
          authorization: sessionStorage.getItem("doctorToken"),
        },
      })
      .then((res) => {
        setAppointments(res.data.appointments);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const updateStatus = (appointmentId, status) => {
    axios
      .put(
        "http://localhost:5000/api/appointments/status",
        {
          appointmentId,
          status,
        },
        {
          headers: {
            authorization: sessionStorage.getItem("doctorToken"),
          },
        }
      )
      .then((res) => {
        toast.success(res.data.message);
        
        // Optimistically update the UI state instead of reloading the page
       setAppointments((prevAppointments) =>
  prevAppointments.filter(
    (item) => item.id !== appointmentId
  )
);
      })
      .catch((err) => {
        console.log(err);
        alert(err.response?.data?.message || err.message);
      });
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
<FaCalendarCheck size={40} />
<h3>Appointments</h3>
        {appointments.map((a) => (
          <div key={a.id} 
className="appointment-card">            <h5>{a.patientName}</h5>
            <p>Date: {a.date}</p>
            <p>
              Time: {a.startTime} - {a.endTime}
            </p>
            <span className={`status-badge ${a.status}`}>
{a.status}
</span>

            <button
              className="btn btn-success me-2"
              onClick={() => updateStatus(a.id, "Completed")}
            >
              Complete
            </button>
              
            <button
              className="btn btn-warning"
              onClick={() => updateStatus(a.id, "Not Arrived")}
            >
              Not Arrived
            </button>

            


<BackButton />
          </div>
        ))}
      </div>
    </>
  );
}

export default DoctorAppointments;