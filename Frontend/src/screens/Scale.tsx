import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Scale() {
  const navigate = useNavigate();
  const { setScale, input } = useFlow();

  function handleSelect(value: "SMALL" | "MEDIUM") {
    setScale(value);

    // temporary debug
    console.log("Collected input:", { ...input, scale: value });

    navigate("/decision");
  }

  return (
    <div>
      <h2>How do you see this business initially?</h2>

      <button onClick={() => handleSelect("SMALL")}>
        Small / Local operations
      </button>

      <button onClick={() => handleSelect("MEDIUM")}>
        Medium / Growth focused
      </button>
    </div>
  );
}
