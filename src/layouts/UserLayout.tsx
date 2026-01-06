import React from 'react'
import {Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const UserLayout = () => {
  return (
    <div>
      <Header />
      <main className='min-h-screen'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default UserLayout
