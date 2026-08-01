import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
        <div className='lg:w-370 md:w-160 w-full p-2 h-fit md:mx-auto grow mb-10'>
            <Navbar />
            <Outlet />
        </div>
        <Footer />
    </div>

  )
}

export default Layout