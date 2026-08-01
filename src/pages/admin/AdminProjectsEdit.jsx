import React from 'react'
import { useParams } from 'react-router'

function AdminProjectsEdit() {
    const { projectId } = useParams(); 

    return (
        <div>
            {projectId}
        </div>
    )
}

export default AdminProjectsEdit