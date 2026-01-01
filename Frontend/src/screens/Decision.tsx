import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";
import { runDecisionEngine } from "../logic/decisionEngine";

export default function Decision() {
  const navigate = useNavigate();
  const { input, setDecision, decision } = useFlow();

  useEffect(() => {
    const result = runDecisionEngine(input);
    setDecision(result);
  }, []);

  if (!decision) return null;

  return (
    <div>
      <h2>Recommended Business Structure</h2>
      <p><strong>{decision.structure}</strong></p>

      <h3>Mandatory Registrations (Now)</h3>
      <ul>
        {decision.mandatoryNow.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Mandatory Registrations (Later)</h3>
      <ul>
        {decision.mandatoryLater.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <button onClick={() => navigate("/documents")}>Continue</button>
    </div>
  );
}
