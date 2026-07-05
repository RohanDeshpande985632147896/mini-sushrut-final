import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
function Profile() {

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="card p-4">

          <h2>
            Profile
          </h2>

          <h5>
            Name:
            {" "}
            {localStorage.getItem(
              "patientName"
            ) ||
            localStorage.getItem(
              "doctorName"
            )}
          </h5>
<BackButton />
          <h5>
            ID:
            {" "}
            {localStorage.getItem(
              "patientId"
            ) ||
            localStorage.getItem(
              "doctorId"
            )}
          </h5>

        </div>

      </div>
    </>
  );
}

export default Profile;