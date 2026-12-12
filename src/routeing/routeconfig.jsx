import { Routes, Route } from "react-router-dom";
import { CustomerListComponent } from "../components/customer/customerlist";
import { CustomerNewComponent } from "../components/customer/customernew";
import { CustomerEditComponent } from "../components/customer/customeredit";
import { CustomerEditNewComponent } from "../components/customer/customernewedit";
export function RouteConfig() {
  return (
    <Routes>
      <Route path="/" element={<CustomerListComponent />} />
      <Route path="/new" element={<CustomerNewComponent />} />
      <Route path="/edit/:id" element={<CustomerEditComponent />} />

      <Route path="/newedit" element={<CustomerEditNewComponent />} />
    </Routes>
  );
}
