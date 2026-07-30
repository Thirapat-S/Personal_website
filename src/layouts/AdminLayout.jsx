import React from 'react'
import { Outlet } from 'react-router'
import AdminSidebar from '../components/AdminSidebar'

function AdminLayout() {
  return (
    <div className="grid grid-cols-[300px_1fr] min-h-screen">
        <AdminSidebar />
        <main>
            <Outlet />   
        </main>
    </div>
  )
}

export default AdminLayout