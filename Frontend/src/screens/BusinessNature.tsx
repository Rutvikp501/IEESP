import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function BusinessNature() {
  const navigate = useNavigate();
  const { setNature } = useFlow();

  function handleSelect(
    value: "SERVICES" | "TRADING" | "MANUFACTURING" | "ONLINE"
  ) {
    setNature(value);
    navigate("/location");
  }

  return (
    <div>
      <h2>What best describes your business?</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <button onClick={() => handleSelect("SERVICES")}>
          Services (IT, consulting, freelancing, etc.)
        </button>

        <button onClick={() => handleSelect("TRADING")}>
          Trading (shop, resale, wholesale)
        </button>

        <button onClick={() => handleSelect("MANUFACTURING")}>
          Manufacturing (factory, production)
        </button>

        <button onClick={() => handleSelect("ONLINE")}>
          Online / E-commerce / Digital business
        </button>
      </div>
    </div>
  );
}
