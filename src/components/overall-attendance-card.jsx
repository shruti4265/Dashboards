import React from "react";
const OverallAttendanceCard = ({ percentage,statusColor,statusText, totalCourses,children }) => {
    const StatusIcon = ({ status }) => {
    switch (status) {
        case 'Good':
            return (
                <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24" width="20" fill="currentColor">
                    <path d="M0 0h24v24H0V0z" fill="none" />
                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
                </svg>
            );
        case 'Average':
            return (
                <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24" width="20" fill="currentColor">
                    <path d="M0 0h24v24H0V0z" fill="none" />
                    <path d="M22 12l-4-4v3H3v2h15v3l4-4z" />
                </svg>
            );
        case 'Needs Attention':
            return (
                <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24" width="20" fill="currentColor">
                    <path d="M0 0h24v24H0V0z" fill="none" />
                    <path d="m16 18 2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6h-6z" />
                </svg>
            );
        default:
            return null; // Return nothing if status is not recognized
    }
};

    return (
        <div className="overall-attendance-card">
            <div className="overall-stats">
                <div className="overall-percentage">{percentage}%</div>
                <div className="overall-status" style={{ color: statusColor }}>
                    <StatusIcon status={statusText} />
                    {statusText}
                </div>
            </div>
            <ul className="stat-details">
                <li className="stat-detail-item">
                    <span>Total Courses</span>
                    <span>{totalCourses}</span>
                </li>
                {children}
            </ul>
        </div>
    );
};

export default OverallAttendanceCard;