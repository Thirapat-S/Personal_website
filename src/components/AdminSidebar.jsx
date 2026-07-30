import React from 'react'
import { Link } from 'react-router'

function AdminSidebar() {
  return (
    <div className='p-2 bg-gray-100'>
        <div className="top">
            <h1 className="text-black font-bold text-2xl">Admin Personal Website</h1>
        </div>
        <hr className='my-2'/>
        <ul className="text-black flex flex-col">
            <li><Link>Project Management</Link></li>
        </ul>
    </div>
  )
}

export default AdminSidebar