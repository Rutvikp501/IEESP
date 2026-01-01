import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "../screens/Landing";
import Intent from "../screens/Intent";
import BusinessNature from "../screens/BusinessNature";
import Location from "../screens/Location";
import Ownership from "../screens/Ownership";
import Scale from "../screens/Scale";
import Decision from "../screens/Decision";
import Documents from "../screens/Documents";
import Schemes from "../screens/Schemes";
import Summary from "../screens/Summary";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Entry */}
      <Route path="/" element={<Landing />} />

      {/* Input Flow */}
      <Route path="/intent" element={<Intent />} />
      <Route path="/nature" element={<BusinessNature />} />
      <Route path="/location" element={<Location />} />
      <Route path="/ownership" element={<Ownership />} />
      <Route path="/scale" element={<Scale />} />

      {/* Output Flow */}
      <Route path="/decision" element={<Decision />} />
      <Route path="/documents" element={<Documents />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/summary" element={<Summary />} />

      {/* Safety fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
