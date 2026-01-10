import { BrowserRouter ,  Route, Routes } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import userRoutes from "./user.routes";
import AdminLayout from "../layouts/AdminLayout";
import adminRouter from "./admin.routes";
import StaffLayout from "../layouts/StaffLayout";
import staffRouter from "./staff.routes";


const indexRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* USER */}
        <Route element={<UserLayout />}>
          {userRoutes()}
        </Route>

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          {adminRouter()}
        </Route>

        {/* STAFF */}
        <Route path="/staff" element={<StaffLayout />}>
          {staffRouter()}
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default indexRouter
