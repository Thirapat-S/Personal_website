import React from 'react'
import { Link } from 'react-router'
import Logo from '../assets/logo.svg'
import { BiFolder, BiSolidDashboard } from 'react-icons/bi'

function AdminSidebar() {
  return (
    <div className='p-2 bg-gray-900'>
        <div className="top flex items-center justify-center my-4">
            <h1 className="text-white font-bold text-2xl">Personal Website</h1>
        </div>
        <hr className='my-2 border-white'/>
        <ul className="text-white flex flex-col w-full gap-2">
          <li className="w-full flex">
            <Link className="hover:bg-gray-700 w-full text-xl py-1 px-1 rounded flex items-center gap-2" to="/admin">
              <BiSolidDashboard className="w-8 h-8"/>
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="w-full flex items-center">
            <Link className="hover:bg-gray-700 w-full text-xl py-1 px-1 rounded flex items-center gap-2" to="/admin/projects">
              <BiFolder className="w-8 h-8"/>
              <span>Project Management</span>
            </Link>
          </li>
        </ul>
    </div>
  )
}

export default AdminSidebar