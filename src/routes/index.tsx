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
            <Route element={<UserLayout/>} />
            {userRoutes()}
        </Routes>
        <Routes>
            <Route element={<AdminLayout/>} />
            {adminRouter()}
        </Routes>
        <Routes>
            <Route element={<StaffLayout/>} />
            {staffRouter()}
        </Routes>
    </BrowserRouter>
  )
}

export default indexRouter
