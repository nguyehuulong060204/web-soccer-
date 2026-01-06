import React from 'react'
import Sidebar from '../components/layout/Sidebar'
import { Outlet } from 'react-router-dom'

const StaffLayout = () => {
  return (
     <div className="flex min-h-screen">
      <Sidebar/>

      <main className="flex-1 p-4 bg-gray-100">
        <Outlet />
      </main>
    </div>
  )
}

export default StaffLayout
