import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { toast } from "react-toastify";

function DoctorProfile() {
  const [doctor, setDoctor] = useState({
    doctorName: "",
    email: "",
    phone: "",
    hospitalAddress: ""
  });
  const [loading, setLoading] = useState(true);

  const token = sessionStorage.getItem("doctorToken");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors/profile", {
          headers: { authorization: token }
        });
        if (res.data?.doctor) {
          setDoctor(res.data.doctor);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed To Load Profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor((prevDoctor) => ({
      ...prevDoctor,
      [name]: value
    }));
  };

  const saveProfile = async () => {
    try {
      await axios.put("http://localhost:5000/api/doctors/profile", doctor, {
        headers: { authorization: token }
      });
      toast.success("Profile Updated");
    } catch (err) {
      console.error(err);
      toast.error("Update Failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="search-box">
          <h2>Doctor Profile</h2>
<img
className="profile-avatar"
src="https://cdn-icons-png.flaticon.com/512/2785/2785482.png"
alt=""
/>
          {loading ? (
            <div className="text-center my-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <label className="form-label">Doctor Name</label>
                <input
                  className="form-control"
                  name="doctorName"
                  value={doctor.doctorName || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  name="email"
                  value={doctor.email || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  name="phone"
                  value={doctor.phone || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Hospital Address</label>
                <input
                  className="form-control"
                  name="hospitalAddress"
                  value={doctor.hospitalAddress || ""}
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-primary me-2" onClick={saveProfile}>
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

export default DoctorProfile;