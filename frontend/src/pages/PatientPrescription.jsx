import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";
function PatientPrescription() {

const [prescriptions,setPrescriptions] =
useState([]);

useEffect(()=>{

axios.get(
"http://localhost:5000/api/prescriptions/patient",
{
headers:{
authorization:
sessionStorage.getItem(
"patientToken"
)
}
}
)
.then((res)=>{

console.log(res.data);

setPrescriptions(
res.data.prescriptions
);

})
.catch((err)=>{

console.log(err);

});

},[]);
const downloadPdf = async (p) => {
  const doc = new jsPDF();
doc.setDrawColor(0,102,204);

doc.rect(
  5,
  5,
  200,
  287
);

doc.rect(
  8,
  8,
  194,
  281
);
  // HEADER
  doc.setFillColor(20, 90, 160);
  doc.rect(0, 0, 210, 30, "F");

  doc.setTextColor(255,255,255);
  doc.setFontSize(22);
  doc.text("Mini Sushrut", 15, 15);

  doc.setFontSize(10);
  doc.text(
    "Doctor Appointment System",
    15,
    23
  );
doc.setFillColor(
  240,
  248,
  255
);

doc.rect(
  10,
  40,
  190,
  235,
  "F"
);
  // TITLE
  doc.setTextColor(0);
  doc.setFontSize(20);
  doc.text(
    "PRESCRIPTION",
    70,
    45
  );

  // PATIENT + DOCTOR DETAILS

  autoTable(doc,{
    startY:55,
    theme:"grid",
    head:[
      [
        "Patient Details",
        "Doctor Details"
      ]
    ],
    body:[
      [
        `Patient ID: ${p.patientId || ""}

Patient Name: ${p.patientName || ""}

Date: ${
new Date(
p.createdAt
).toLocaleDateString()
}`,
        `Doctor ID: ${p.doctorId || ""}

Doctor Name: ${
p.doctorName || ""
}`
      ]
    ]
  });

  let y =
  doc.lastAutoTable.finalY + 15;

  // DIAGNOSIS

  doc.setFontSize(15);
  doc.setTextColor(0,102,204);

  doc.text(
    "Diagnosis",
    14,
    y
  );

  y += 8;

  doc.setTextColor(0);

  doc.rect(
    14,
    y,
    180,
    20
  );

  doc.text(
    p.diagnosis || "-",
    18,
    y + 12
  );

  y += 35;

  // MEDICINES

  doc.setTextColor(
    0,
    150,
    0
  );

  doc.text(
    "Medicines",
    14,
    y
  );

  y += 8;

  doc.setTextColor(0);

  doc.rect(
    14,
    y,
    180,
    30
  );

  doc.text(
    p.medicines || "-",
    18,
    y + 12
  );

  y += 45;

  // NOTES

  doc.setTextColor(
    128,
    0,
    128
  );

  doc.text(
    "Notes / Advice",
    14,
    y
  );

  y += 8;

  doc.setTextColor(0);

  doc.rect(
    14,
    y,
    180,
    30
  );

  doc.text(
    p.notes || "-",
    18,
    y + 12
  );

  y += 45;

  // NEXT VISIT

  doc.setTextColor(
    255,
    128,
    0
  );

  doc.text(
    "Next Visit",
    14,
    y
  );

  doc.setTextColor(0);

  doc.text(
    p.nextVisitDate
      ? new Date(
          p.nextVisitDate
        ).toLocaleDateString()
      : "-",
    60,
    y
  );

  // SIGNATURE

  y += 20;

doc.line(
  14,
  y,
  70,
  y
);

doc.setFontSize(11);

doc.text(
  p.doctorName || "Doctor",
  20,
  y + 8
);

doc.text(
  "Doctor Signature",
  20,
  y + 15
);
  // FOOTER

  doc.setFontSize(10);

  doc.setFontSize(9);

doc.text(
  "Thank you for trusting Mini Sushrut",
  50,
  285
);
const qrData =
`http://localhost:3000/verify-prescription/${p.id}`;

const qrImage =
await QRCode.toDataURL(qrData);

doc.addImage(
  qrImage,
  "PNG",
  155,
  235,
  35,
  35
);

doc.setFontSize(8);

doc.text(
  "Scan To Verify",
  155,
  275
);
  doc.save(
    `Prescription_${p.id}.pdf`
  );
};
return(

<>
<Navbar/>

<div className="container mt-4">

<h2>My Prescriptions</h2>

{prescriptions.map((p)=>(

<div
key={p.id}
className="prescription-card card p-3 mb-3 shadow">

<h5>
Diagnosis
</h5>

<p>
{p.diagnosis}
</p>

<h5>
Medicines
</h5>

<p>
{p.medicines}
</p>

<h5>
Notes
</h5>

<p>
{p.notes}
</p>

<p>
Next Visit:
{p.nextVisitDate}
</p>
<button
className="btn btn-success"
onClick={()=>
downloadPdf(p)
}
>
Download PDF
</button>
</div>

))}

</div>

</>

);

}

export default PatientPrescription;