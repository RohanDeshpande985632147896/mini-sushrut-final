import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";

function DoctorHistory() {
const navigate = useNavigate();

const [appointments, setAppointments] =
useState([]);

useEffect(() => {


axios.get(
  "http://localhost:5000/api/appointments/doctor/history",
  {
    headers: {
      authorization:
  sessionStorage.getItem(
    "doctorToken"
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
<> <Navbar />


  <div className="container mt-4">

    <h2>
      Doctor History
    </h2>

    {appointments.map((a) => (

      <div
        key={a.id}
        className="card p-3 mb-3 shadow"
      >

        <h5>
          {a.patientName}
        </h5>

        <p>
          {a.date}
        </p>

        <p>
          {a.startTime}
          {" - "}
          {a.endTime}
        </p>

        <p>
          {a.status}
          <button
className="btn btn-success"
onClick={()=>
navigate(
"/add-prescription",
{
state:{
appointmentId:a.id,
patientId:a.patientId,
patientName:a.patientName
}
}
)
}
>
Write Prescription
</button>
        </p>
          <BackButton />

      </div>

    ))}

  </div>
</>


);
}

export default DoctorHistory;
