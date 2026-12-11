import { Routes, Route } from "react-router-dom";
import { CustomerListComponent } from "../components/customer/customerlist";
import { CustomerNewComponent } from "../components/customer/customernew";
export function RouteConfig() {
  return (
    <Routes>
      <Route path="/" element={<CustomerListComponent />} />
      <Route path="/new" element={<CustomerNewComponent />} />
    </Routes>
  );
}
