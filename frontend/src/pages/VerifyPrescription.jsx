import { useParams } from "react-router-dom";

function VerifyPrescription() {

  const { id } = useParams();

  return (

    <div className="container mt-5">

      <h2>
        Prescription Verification
      </h2>

      <p>
        Prescription ID : {id}
      </p>

    </div>

  );

}

export default VerifyPrescription;