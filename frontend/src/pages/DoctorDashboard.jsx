import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { FaUserMd } from "react-icons/fa";
import BackButton from "../components/BackButton";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import {
FaCalendarCheck,
FaCheckCircle,
FaClock,
FaTimesCircle
} from "react-icons/fa";   
import "../styles/Dashboard.css";        
function DoctorDashboard() {

  const [data, setData] = useState({});

  useEffect(() => {

    axios.get(
      "http://localhost:5000/api/dashboard/doctor",
      {
        headers: {
          authorization:
            sessionStorage.getItem("doctorToken"),
        },
      }
    )
    .then((res) => {
      setData(res.data);
    })
    .catch((err) => {

  console.log("Dashboard Error");

  console.log(err);

  console.log(err.response);

  console.log(err.response?.data);

  toast.error("Dashboard Error");

});
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="dashboard-title">
<FaUserMd /> Doctor Dashboard
</h2>

        <div className="row">


          <div className="col-md-3 mb-3">
<div className="dashboard-card card-total">
<FaCalendarCheck/>
<h5>Total</h5>
<h2>{data.totalAppointments || 0}</h2>
</div>
</div>

<div className="col-md-3 mb-3">
<div className="dashboard-card card-completed">
<FaCheckCircle/>
<h5>Completed</h5>
<h2>{data.completed || 0}</h2>
</div>
</div>

<div className="col-md-3 mb-3">
<div className="dashboard-card card-upcoming">
<FaClock/>
<h5>Upcoming</h5>
<h2>{data.upcoming || 0}</h2>
</div>
</div>

<div className="col-md-3 mb-3">
<div className="dashboard-card card-cancelled">
<FaTimesCircle/>
<h5>Cancelled</h5>
<h2>{data.cancelled || 0}</h2>
</div>
</div>
          <h3 className="mt-5">
Last 7 Days History
</h3>

<table className="table history-table">
<thead>

<tr>
<th>Date</th>
<th>Total</th>
<th>Completed</th>
<th>Not Arrived</th>
<th>Cancelled</th>
</tr>

</thead>

<tbody>

{data.history?.map((day)=>(

<tr key={day._id}>

<td>{day._id}</td>

<td>{day.total}</td>

<td>{day.completed}</td>

<td>{day.notArrived}</td>

<td>{day.cancelled}</td>

</tr>

))}

</tbody>

</table>
<div
className="chart-card"
style={{
height:"450px",
background:"white",
padding:"20px",
borderRadius:"15px"
}}
>

<h4>Weekly Analytics</h4>

<ResponsiveContainer
width="100%"
height={350}
>

<BarChart
data={data.history || []}
>

<CartesianGrid strokeDasharray="3 3" />

<XAxis dataKey="_id" />

<YAxis />

<Tooltip />

<Bar
dataKey="completed"
fill="#198754"
/>

<Bar
dataKey="notArrived"
fill="#ffc107"
/>

<Bar
dataKey="cancelled"
fill="#dc3545"
/>

</BarChart>

</ResponsiveContainer>

</div>
          <BackButton />

        </div>

      </div>
    </>
  );
}

export default DoctorDashboard;