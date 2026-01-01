import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Summary() {
  const navigate = useNavigate();
  const { decision, resetFlow } = useFlow();

  if (!decision) return null;

  return (
    <div>
      <h2>Your Business Start Summary</h2>

      <p><strong>Structure:</strong> {decision.structure}</p>

      <h3>Registrations (Now)</h3>
      <ul>
        {decision.mandatoryNow.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <h3>Registrations (Later)</h3>
      <ul>
        {decision.mandatoryLater.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <h3>Documents</h3>
      <ul>
        {decision.documents.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <h3>Schemes</h3>
      <ul>
        {decision.schemes.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <button
        onClick={() => {
          resetFlow();
          navigate("/");
        }}
      >
        Start Again
      </button>
    </div>
  );
}
