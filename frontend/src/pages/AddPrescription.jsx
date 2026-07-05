import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

function AddPrescription(){

const location = useLocation();

const {
appointmentId,
patientId,
patientName
}=location.state;

const [diagnosis,setDiagnosis]=useState("");
const [medicines,setMedicines]=useState("");
const [notes,setNotes]=useState("");
const [nextVisitDate,setNextVisitDate]=useState("");

const savePrescription=()=>{

axios.post(
"http://localhost:5000/api/prescriptions/add",
{
appointmentId,
patientId,
diagnosis,
medicines,
notes,
nextVisitDate
},
{
headers:{
authorization:
sessionStorage.getItem("doctorToken")
}
}
)
.then(()=>{
toast.success("Saved");
});

};

return(
<div className="container mt-4">

<h2>
Prescription
</h2>

<h4>
{patientName}
</h4>

<textarea
className="form-control mb-3"
placeholder="Diagnosis"
onChange={(e)=>
setDiagnosis(e.target.value)
}
/>

<textarea
className="form-control mb-3"
placeholder="Medicines"
onChange={(e)=>
setMedicines(e.target.value)
}
/>

<textarea
className="form-control mb-3"
placeholder="Notes"
onChange={(e)=>
setNotes(e.target.value)
}
/>

<input
type="date"
className="form-control mb-3"
onChange={(e)=>
setNextVisitDate(e.target.value)
}
/>

<button
className="btn btn-primary"
onClick={savePrescription}
>
Save
</button>

</div>
);

}

export default AddPrescription;