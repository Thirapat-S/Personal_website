import React from 'react';
import { useProjects } from '../hooks/useProjects';
import "boxicons";
import { Link } from 'react-router';

function Projects() {

    const {projects, loading, error} = useProjects();
    if (import.meta.env.DEV) {
        console.log(projects);
    }

    const statusColor = {
        planning: {
            bg: "bg-gray-100",
            text: "text-gray-600",
            border: "border-gray-300",
            label: "Planning"
        },
        "in-progress": {
            bg: "bg-yellow-100",
            text: "text-yellow-700",
            border: "border-yellow-300",
            label: "In Progress"
        },
        completed: {
            bg: "bg-green-100",
            text: "text-green-700",
            border: "border-green-300",
            label: "Completed"
        }
    };

    function statusBadge({ status }) {
        const color = statusColor[status] || statusColor.planning;

        return (
            <span className={`px-3 py-1 rounded text-xl font-medium border ${color.bg} ${color.text} ${color.border}`}>
                {color.label}
            </span>
        )
    }

    if (loading) return (
                        <div className="flex items-center justify-center gap-5 mt-10">
                            <box-icon name="loader-alt" className="animate-spin" size="lg"></box-icon>
                            <span className="text-2xl">Loading</span>
                        </div>
                    )

    return (
        <div>
            <div className="top mt-2">
                <h1 className="text-2xl">Projects</h1>
            </div>
            <div className="project-lists grid md:grid-cols-3 sm:gird-cols-1 mt-2">
                {projects.map((project) => (
                    <Link 
                        className="border border-gray-300 w-full px-4 py-2 rounded hover:bg-gray-100 active:bg-gray-200" 
                        key={project.id}
                    >
                        <div className="flex justify-between items-center mb-3">
                            <h1 className="text-2xl">{project.title}</h1>
                            {statusBadge(project.status)}
                        </div>
                        <p className="text-[17px] text-gray-600">{project.description}</p>
                        <div 
                            className="flex gap-3 mt-2"
                        >
                            {
                                project.techStack.map((stack) => (
                                    <div 
                                        className="border border-gray-400 bg-gray-200 px-1 rounded-full"
                                        key={stack}
                                    >
                                        {stack}
                                    </div>
                                ))
                            }
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Projects