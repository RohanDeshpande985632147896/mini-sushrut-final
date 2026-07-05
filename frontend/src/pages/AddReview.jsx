import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

function AddReview(){

const location =
useLocation();

const {
doctorId,
appointmentId
} = location.state;

const [rating,setRating] =
useState(5);

const [review,setReview] =
useState("");

const submitReview = ()=>{

axios.post(

"http://localhost:5000/api/reviews/add",

{
doctorId,
appointmentId,
rating,
review
},

{
headers:{
authorization:
sessionStorage.getItem(
"patientToken"
)
}
}

)

.then(()=>{

toast.success(
"Review Submitted"
);

})

.catch(()=>{

toast.error(
"Failed"
);

});

};

return(

<div className="container mt-5">

<h2>Rate Doctor</h2>

<input
type="number"
min="1"
max="5"
className="form-control mb-3"
value={rating}
onChange={(e)=>
setRating(
e.target.value
)}
/>

<textarea
className="form-control mb-3"
value={review}
onChange={(e)=>
setReview(
e.target.value
)}
/>

<button
className="btn btn-success"
onClick={submitReview}
>

Submit Review

</button>

</div>

);

}

export default AddReview;
