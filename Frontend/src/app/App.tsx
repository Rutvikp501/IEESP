import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { FlowProvider } from "../store/flowContext";

export default function App() {
  return (
    <BrowserRouter>
      <FlowProvider>
        <AppRoutes />
      </FlowProvider>
    </BrowserRouter>
  );
}
