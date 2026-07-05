import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";import { useLocation } from "react-router-dom";
function BookAppointment() {

  const [doctorId, setDoctorId] =
    useState("");

  const [slots, setSlots] =
    useState([]);

 const loadSlots = () => {

  axios
    .get(
      `http://localhost:5000/api/slots/available/${doctorId}`
    )
    .then((res) => {

      console.log(res.data);

      setSlots(res.data.slots);

      if (res.data.slots.length === 0) {
        toast.warning("No Slots Found");
      }

    })
    .catch((err) => {

      console.log(err);

      toast.error("Error Loading Slots");

    });

};
  const bookAppointment = (
    slotId
  ) => {

    axios
      .post(
        "http://localhost:5000/api/appointments/book",
        {
          slotId,
        },
        {
          headers: {
            authorization:
sessionStorage.getItem(
"patientToken"
)
          },
        }
      )
      .then(() => {

        toast.success(
          "Appointment Booked Successfully"
        );

      })
    .catch((err) => {

  console.log(err.response?.data);

  toast.error(
    err.response?.data?.message ||
    "Booking Failed"
  );

});
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2>
          Book Appointment
        </h2>

        <input
          className="form-control mb-3"
          placeholder="Doctor ID"
          onChange={(e) =>
            setDoctorId(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-primary mb-4"
          onClick={loadSlots}
        >
          Show Slots
        </button>

        {slots.map((slot) => (

          <div
key={slot.id}
className="slot-card card p-3 mb-3 shadow"          >

            <h5>
              {slot.date}
            </h5>

            <p>
              {slot.startTime}
              {" - "}
              {slot.endTime}
            </p>

            <button
              className="btn btn-success"
              onClick={() =>
  bookAppointment(
    slot.id
  )
}
                
              
            >
              Book
            </button>

          </div>

        ))}

      </div>
    </>
  );
}

export default BookAppointment;