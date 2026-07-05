function PrescriptionView() {

const [prescription,setPrescription] =
useState({});

const downloadPdf = ()=>{

const doc = new jsPDF();

doc.text(
"Doctor Prescription",
20,
20
);

doc.text(
`Diagnosis: ${prescription.diagnosis}`,
20,
40
);

doc.text(
`Medicines: ${prescription.medicines}`,
20,
60
);

doc.text(
`Notes: ${prescription.notes}`,
20,
80
);

doc.save("prescription.pdf");

};

return(

<div className="container">

<h2>Prescription</h2>

<p>
Diagnosis:
{prescription.diagnosis}
</p>

<p>
Medicines:
{prescription.medicines}
</p>

<p>
Notes:
{prescription.notes}
</p>

<button
className="btn btn-danger"
onClick={downloadPdf}
>
Download PDF
</button>

</div>

);

}