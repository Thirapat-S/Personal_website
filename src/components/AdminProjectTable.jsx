import React from 'react'
import { statusBadge } from '../utils/uiUtils';
import { useNavigate } from 'react-router';

function AdminProjectTable({ projects }) {
    const navigate = useNavigate();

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

    return (
        <div className='rounded-xl border border-gray-800 mt-3 overflow-hidden shadow-sm'>
            <table className='w-full border-collapse'>
                <thead className='bg-black'>
                    <tr>
                        <th className='text-sm font-semibold uppercase tracking-wider text-white p-4 text-left'>Title</th>
                        <th className='text-sm font-semibold uppercase tracking-wider text-white p-4 text-left'>Submission type</th>
                        <th className='text-sm font-semibold uppercase tracking-wider text-white p-4 text-left'>Status</th>
                        <th className='text-sm font-semibold uppercase tracking-wider text-white p-4 text-left'>Start date</th>
                    </tr>
                </thead>
                <tbody className='divide-y divide-gray-200'>
                    {
                        projects.map((item, index) => (
                            <tr
                                onClick={() => navigate(`/admin/projects/${item.id}`)}
                                key={item.id}
                                className={`text-base transition-colors hover:bg-gray-100 ${
                                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                }`}
                            >
                                <td className='p-4 font-medium text-gray-900'>{item.title}</td>
                                <td className='p-4 text-gray-600'>{item.submission_type}</td>
                                <td className='p-4'>{statusBadge(item.status)}</td>
                                <td className='p-4 text-gray-600'>
                                    {item.startDate?.seconds
                                        ? new Date(item.startDate.seconds * 1000).toLocaleDateString('th-TH')
                                        : "-"}
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default AdminProjectTable