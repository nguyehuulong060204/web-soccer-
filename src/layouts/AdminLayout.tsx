import React from 'react'
import Sidebar from '../components/layout/Sidebar'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div className='flex min-h-screen'>
        <Sidebar/>
        <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
