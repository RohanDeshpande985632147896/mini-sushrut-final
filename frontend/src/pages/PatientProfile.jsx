import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { toast } from "react-toastify";

function PatientProfile() {
  const [patient, setPatient] = useState({
    patientName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: ""
  });
  
  const [loading, setLoading] = useState(true);

  // Get token safely
  const token = sessionStorage.getItem("patientToken");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/patients/profile", {
          headers: { authorization: token }
        });

        if (res.data?.patient) {
          setPatient(res.data.patient);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        toast.error("Failed To Load Profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
    
    // Explicitly returning nothing to guarantee no "is not a function" error here
    return undefined; 
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient((prevPatient) => ({
      ...prevPatient,
      [name]: value
    }));
  };

  const saveProfile = async () => {
    try {
      await axios.put("http://localhost:5000/api/patients/profile", patient, {
        headers: { authorization: token }
      });

      localStorage.setItem("patientName", patient.patientName);
      toast.success("Profile Updated Successfully");
    } catch (err) {
      console.error("Error updating profile:", err);
      toast.error("Update Failed");
    }
  };

  return (
    <>
      <Navbar />
      <div
className="container d-flex justify-content-center align-items-center"
style={{minHeight:"80vh"}}
>
<div
className="profile-card card p-5"style={{
maxWidth:"500px",
width:"100%"
}}
>
          <h2>Patient Profile</h2>
          <img
  className="profile-img"
  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  alt="Patient"
/>
          {loading ? (
            <div className="text-center my-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
            
          ) : (
            <>
              <input
                className="form-control mb-3"
                name="patientName"
                placeholder="Patient Name"
                value={patient.patientName || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="email"
                placeholder="Email"
                value={patient.email || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="phone"
                placeholder="Phone"
                value={patient.phone || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="address"
                placeholder="Address"
                value={patient.address || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="city"
                placeholder="City"
                value={patient.city || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="state"
                placeholder="State"
                value={patient.state || ""}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="country"
                placeholder="Country"
                value={patient.country || ""}
                onChange={handleChange}
              />

              <button className="btn btn-success me-2" onClick={saveProfile}>
                Save Changes
              </button>
            </>
          )}
          
          <BackButton />
        </div>
      </div>
    </>
  );
}

export default PatientProfile;