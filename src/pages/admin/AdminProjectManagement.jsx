import React from 'react'
import { Link, useOutletContext } from 'react-router'
import AdminProjectTable from '../../components/AdminProjectTable';

function AdminProjectManagement() {

    const { projects, loading, error } = useOutletContext();
    if (import.meta.env.DEV) {
        console.log("projects", projects);
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center">
                <div className="start">
                    <h1 className="text-4xl">Projects</h1>
                    <span className="text-gray-400">All {projects.length} projects</span>
                </div>
                <div className="end">
                    <Link className="bg-black text-white text-2xl py-2 px-3 rounded-md cursor-pointer hover:bg-gray-900">
                        Add Project
                    </Link>
                </div>
            </div>

            <AdminProjectTable projects={projects}/>

        </div>
    )
}

export default AdminProjectManagement