
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";
function CreateSlot() {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [duration, setDuration] = useState("");

  const createSlot = () => {
    axios
      .post(
        "http://localhost:5000/api/slots/create",
        {
          date,
          startTime,
          endTime,
          duration,
        },
        {
          headers: {
            authorization: sessionStorage.getItem("doctorToken"),
          },
        }
      )
      .then((res) => {
        alert(res.data.message);
      })
      .catch((err) => {
  console.log(err);
  console.log(err.response);
  console.log(err.response?.data);

  toast.error(
    err.response?.data?.message ||
    "Error Creating Slot"
  );
});
      

      
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">

  <div className="glass-card">

    <h2>Create Slots</h2>

    <input
  type="date"
  className="form-control mb-3"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>

          <input
            type="time"
            className="form-control mb-3"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />

          <input
            type="time"
            className="form-control mb-3"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
<BackButton />
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <button className="btn btn-primary" onClick={createSlot}>
            Create Slot
          </button>
        </div>
      </div>
    </>
  );
}

export default CreateSlot;
