import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Start your business with clarity</h1>
      <button onClick={() => navigate("/intent")}>
        Start with my business
      </button>
    </div>
  );
}
