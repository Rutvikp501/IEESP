import { useNavigate } from "react-router-dom";
import { useFlow } from "../store/flowContext";
import states from "../data/states.json";

export default function Location() {
  const navigate = useNavigate();
  const { setState } = useFlow();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (!value) return;

    setState(value);
    navigate("/ownership");
  }

  return (
    <div>
      <h2>Where will your business operate from?</h2>

      <select defaultValue="" onChange={handleChange}>
        <option value="" disabled>
          Select a state
        </option>

        {states.map((state) => (
          <option key={state.code} value={state.code}>
            {state.name}
          </option>
        ))}
      </select>
    </div>
  );
}
