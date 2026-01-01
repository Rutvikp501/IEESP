import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Schemes() {
  const navigate = useNavigate();
  const { decision } = useFlow();

  if (!decision) return null;

  return (
    <div>
      <h2>Relevant Government Schemes</h2>

      <ul>
        {decision.schemes.map((scheme) => (
          <li key={scheme}>{scheme}</li>
        ))}
      </ul>

      <button onClick={() => navigate("/summary")}>View Summary</button>
    </div>
  );
}
