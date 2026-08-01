import React from 'react'
import { BiChevronLeft, BiTrashAlt } from 'react-icons/bi';
import { BsEyeFill } from 'react-icons/bs';
import { Link, useParams } from 'react-router'

function AdminProjectsEdit() {
    const { projectId } = useParams(); 

    return (
        <div className="grid grid-cols-2 w-full h-fit p-4">
            <div className="top col-span-2 flex items-center justify-between">
                <Link className="flex items-center group">
                    <BiChevronLeft className='w-10 h-10 group-hover:fill-gray-500'/>
                    <span className="text-xl font-bold group-hover:text-gray-500">Back</span>
                </Link>
                <div className="flex gap-5">
                    <button className='flex items-center justify-center gap-1 border border-red-500 px-2 py-1 rounded text-red-500 hover:bg-red-500 hover:text-white duration-200'>
                        <BiTrashAlt />
                        <span>Delete</span>
                    </button>
                    <button className='flex items-center justify-center gap-1 border border-black px-2 py-1 rounded text-black hover:bg-black hover:text-white duration-200'>
                        <BsEyeFill />
                        <span>Preview</span>
                    </button>
                    <button className='border border-black px-2 py-1 rounded text-white hover:bg-gray-800 bg-black'>
                        Save Changes
                    </button>
                </div>
            </div>
            <div className="main bg-red-100">
                {/* project simple infomation */}
                <div className="bg-gray-100">
                    <div className="project-name">
                        <h1>Project name</h1>
                    </div>
                </div>
            </div>
            <div className="side bg-yellow-100"></div>
        </div>
    )
}

export default AdminProjectsEdit