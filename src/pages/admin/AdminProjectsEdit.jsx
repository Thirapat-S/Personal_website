import React, { useEffect, useState } from 'react'
import { BiChevronLeft, BiTrashAlt } from 'react-icons/bi';
import { BsEyeFill } from 'react-icons/bs';
import { Link, useParams } from 'react-router'
import { useProject } from '../../hooks/useProjects';
import ImageDropZone from '../../components/ImageDropZone';

function AdminProjectsEdit() {
    const { projectId } = useParams(); 
    const { data, loading, error } = useProject(projectId);
    const [projectData, setProjectData] = useState({});
    const [newImage, setNewImage] = useState(null);

    useEffect(() => {
        if (data) {
            setProjectData({
                ...data
            });
        }
    }, [data]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!data) {
        return <div>Project not found.</div>;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        const newData = {...projectData, [name]: value};
        setProjectData(newData);

        console.log(newData);
    }

    return (
        <div className="grid grid-cols-2 w-full h-fit p-4">
            {/* top bar */}
            <div className="top col-span-2 flex items-center justify-between">
                <Link className="flex items-center group" to="/admin/projects">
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
            <div className="main p-5">
                {/* project simple infomation */}
                <div className="bg-gray-50 p-2 rounded">
                    <div className="project-name">
                        <h1 className="text-2xl font-bold">Project name</h1>
                        <input 
                            type="text" 
                            defaultValue={projectData.id} 
                            onChange={(e) => handleChange(e)} 
                            name='id'
                            className='text-xl px-2 py-1 rounded w-full focus:outline-none bg-gray-200 mt-1'
                        />
                    </div>
                    <div className="description mt-4">
                        <h1 className="text-2xl font-bold">description</h1>
                        <textarea 
                            type="text" 
                            defaultValue={projectData.description} 
                            onChange={(e) => handleChange(e)} 
                            name='description'
                            className='text-xl px-2 py-1 rounded w-full focus:outline-none bg-gray-200 mt-1 max-h-40'
                        />
                    </div>
                </div>
                {/* project image dragging */}
                <div className="mt-5">
                    <ImageDropZone 
                        value={data.image ? data.image : null}
                        onChange={(file) => {
                            if (import.meta.env.DEV) {
                                setNewImage(file);
                                console.log("onChange");
                            }
                        }}
                    />
                </div>
            </div>
            <div className="side bg-yellow-100"></div>
        </div>
    )
}

export default AdminProjectsEdit