import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Ownership() {
  const navigate = useNavigate();
  const { setOwnership } = useFlow();

  function handleSelect(value: "INDIVIDUAL" | "PARTNERS") {
    setOwnership(value);
    navigate("/scale");
  }

  return (
    <div>
      <h2>How are you starting the business?</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <button onClick={() => handleSelect("INDIVIDUAL")}>
          Alone
        </button>

        <button onClick={() => handleSelect("PARTNERS")}>
          With partners
        </button>
      </div>
    </div>
  );
}
