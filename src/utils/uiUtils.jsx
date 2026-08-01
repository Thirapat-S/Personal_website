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

export function statusBadge({ status }) {
    const color = statusColor[status] || statusColor.planning;

    return (
        <span className={`px-3 py-1 rounded text-xl font-medium border ${color.bg} ${color.text} ${color.border}`}>
            {color.label}
        </span>
    )
}