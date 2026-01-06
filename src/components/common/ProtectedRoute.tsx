// Kiểm tra quyền truy cập vào các tài khoản của user , admin , staffRouter

import { Navigate, Outlet } from 'react-router-dom';


type Role = "admin" | "staff" | "user";
type ProtectedRouteProps = {
  role : Role;
};

const ProtectedRoute = ({ role }: ProtectedRouteProps) => {
    const {user , isloading} = {user : {role : "admin"}, isloading : false}; // Mocked user data and loading state

    if (isloading) {
        return <div>Loading...</div>; // You can replace this with a loading spinner
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (!role) {
        return <Navigate to="/unauthorized" />;
    }

    return <Outlet />;
}
export default ProtectedRoute;