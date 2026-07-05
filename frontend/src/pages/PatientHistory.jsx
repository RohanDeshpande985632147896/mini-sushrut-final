import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { useNavigate }
from "react-router-dom";


function PatientHistory() {

const navigate =
useNavigate();


  const [appointments, setAppointments] =
    useState([]);

  useEffect(() => {

    
      axios.get(
        "http://localhost:5000/api/appointments/patient/history",
      {
        headers: {
          authorization:
  sessionStorage.getItem(
    "patientToken"
  )
        }
      }
    )
    .then((res) => {
      setAppointments(
        res.data.appointments
      );
    });

  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2>Patient History</h2>

        {appointments.map((a) => (

          <div
            key={a.id}
className="history-card card p-3 mb-3 shadow"          >

            <h5>{a.patientName}</h5>

            <p>{a.date}</p>

            <p>{a.startTime} - {a.endTime}</p>

            <p>{a.status}</p>

            {a.status==="Completed" && (

<button
className="btn btn-warning"
>
Rate Doctor
</button>

)}
<button
className="btn btn-info"
onClick={()=>
navigate(
"/prescription",
{
state:{
appointmentId:a.id
}
}
)
}
>
View Prescription
</button>
<button
className="btn btn-warning"
onClick={()=>navigate(
"/review",
{
state:{
doctorId:a.doctorId,
appointmentId:a.id
}
}
)}
>
Rate Doctor
</button>


          </div>

        ))}

      </div>
    </>
  );
}

export default PatientHistory;