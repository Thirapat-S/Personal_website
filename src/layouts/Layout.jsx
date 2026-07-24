import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Layout() {
  return (
    <>
        <div className='lg:w-300 md:w-180 w-full p-2 h-screen md:mx-auto'>
            <Navbar />
            <Outlet />
        </div>
        <Footer />
    </>

  )
}

export default Layout