import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";

export default function Intent() {
  const navigate = useNavigate();
  const { setIntent } = useFlow();

  function handleSelect(value: "NEW" | "FORMALIZE") {
    setIntent(value);
    navigate("/nature");
  }

  return (
    <div>
      <h2>Are you starting a new business or formalizing an existing one?</h2>

      <button onClick={() => handleSelect("NEW")}>
        Start a new business
      </button>

      <button onClick={() => handleSelect("FORMALIZE")}>
        Formalize existing business
      </button>
    </div>
  );
}
