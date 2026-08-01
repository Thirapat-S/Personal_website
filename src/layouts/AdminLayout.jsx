import React from 'react'
import { Outlet } from 'react-router'
import AdminSidebar from '../components/AdminSidebar'
import { useProjects } from '../hooks/useProjects';

function AdminLayout() {

  const projectData = useProjects();
  if (import.meta.env.DEV) {
    console.log(projectData.projects);
  }

  return (
    <div className="grid grid-cols-[300px_1fr] min-h-screen">
        <AdminSidebar />
        <main>
            <Outlet context={projectData}/>   
        </main>
    </div>
  )
}

export default AdminLayout