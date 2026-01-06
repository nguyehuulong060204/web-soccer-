import { Route } from "react-router-dom";
import AdminDashboardPage from "../pages/admin/Dashboard/AdminDashboardPage";
import AdminProductsPage from "../pages/admin/Products/AdminProductsPage";
import ReportsPage from "../pages/admin/Reports/ReportsPage";
import AdminStaffsPage from "../pages/admin/Staffs/AdminStaffsPage";
import AdminUsersPage from "../pages/admin/Users/AdminUsersPage";

const adminRouter = () => {
  return (
    <>
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/products" element={<AdminProductsPage />} />
      <Route path="/admin/reports" element={<ReportsPage />} />
      <Route path="/admin/staffs" element={<AdminStaffsPage />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
    </>
  );
};

export default adminRouter;
