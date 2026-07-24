import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Layout() {
  return (
    <div className="">
        <div className='lg:w-300 md:w-160 w-full p-2 h-fit md:mx-auto'>
            <Navbar />
            <Outlet />
        </div>
        <Footer />
    </div>

  )
}

export default Layout