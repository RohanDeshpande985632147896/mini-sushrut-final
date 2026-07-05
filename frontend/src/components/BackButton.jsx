import { useNavigate } from "react-router-dom";

function BackButton() {

  const navigate = useNavigate();

  return (
    <div className="text-center my-4">

      <button
        className="btn btn-primary px-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

    </div>
  );
}

export default BackButton;