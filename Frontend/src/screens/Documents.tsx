import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Documents() {
  const navigate = useNavigate();
  const { decision } = useFlow();

  if (!decision) return null;

  return (
    <div>
      <h2>Documents You Will Need</h2>

      <ul>
        {decision.documents.map((doc) => (
          <li key={doc}>{doc}</li>
        ))}
      </ul>

      <button onClick={() => navigate("/schemes")}>Continue</button>
    </div>
  );
}
