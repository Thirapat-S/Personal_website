import React from 'react'
import { signOutFirebase } from './auth/adminAuth'
import { PiProjectorScreenChartThin } from "react-icons/pi";
import { Link, useOutletContext } from 'react-router';
import AdminProjectTable from '../../components/AdminProjectTable';

function AdminDashboard() {

  const { projects, loading, error } = useOutletContext();
  if (import.meta.env.DEV) {
    console.log("projects", projects);
  }

  return (
    <div className="">
      <div className="dashCount grid grid-cols-5">
        <Link className="bg-black m-3 p-2 rounded cursor-pointer hover:bg-gray-900 flex" to="/admin/projects">
          <div className="w-full">
            <PiProjectorScreenChartThin className='w-20 h-20 fill-white'/>
          </div>
          <div className="count text-right text-xl text-white w-full flex flex-col items-center justify-center">
            <span>{projects.length}</span>
            <span className='text-center text-[17px]'>Project</span>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default AdminDashboard