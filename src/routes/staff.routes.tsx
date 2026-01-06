
import { Route } from 'react-router-dom'
import StaffDashboardPage from '../pages/staff/Dashboard/StaffDashboardPage'
import OrdersPage from '../pages/staff/Orders/OrdersPage'
import StaffProfilePage from '../pages/staff/Profile/StaffProfilePage'

const staffRouter = () => {
  return (
    <>
        <Route path="/staff" element={<StaffDashboardPage/>} />
        <Route path="/staff/orders" element={<OrdersPage/>} />
        <Route path="/staff/profile" element={<StaffProfilePage/>} />
    </>
  )
}

export default staffRouter
