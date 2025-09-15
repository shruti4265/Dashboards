import React, { useState, useEffect } from 'react';
import { teacherData } from '../data/mockData';
import Navbar from '../components/Navbar';
import OverallAttendanceCard from '../components/overall-attendance-card';
import QrCodeModal from '../components/QRCodeModal';
import CourseCard from '../components/CourseCard';
import './styles.css';
function TeacherDashboard() {
    const [stats, setStats] = useState({ percentage: 0, totalCourses: 0, totalStudents: 0, statusText: '', statusColor: '' });
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    useEffect(() => {
        const scriptId = 'qrcode-script';
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://cdn.jsdelivr.net/npm/qrcode@1/build/qrcode.min.js';
            script.async = true;
            document.body.appendChild(script);
        }

        const courses = teacherData.courses;
        const totalCourses = courses.length;
        if (totalCourses > 0) {
            const totalStudents = courses.reduce((sum, course) => sum + course.students, 0);
            const totalPercentage = courses.reduce((sum, course) => sum + course.attendance, 0);
            const averagePercentage = Math.round(totalPercentage / totalCourses);
            let attendanceInfo;
            if (averagePercentage >= 85) { attendanceInfo = { statusText: 'Good', statusColor: 'var(--green)' }; } 
            else if (averagePercentage >= 75) { attendanceInfo = { statusText: 'Average', statusColor: 'var(--yellow)' }; } 
            else { attendanceInfo = { statusText: 'Needs Improvement', statusColor: 'var(--red)' }; }
            setStats({
                percentage: averagePercentage,
                totalCourses: totalCourses,
                totalStudents: totalStudents,
                statusText: attendanceInfo.statusText,
                statusColor: attendanceInfo.statusColor,
            });
        }
    }, []);

    const handleStartSession = (course) => {
        setSelectedCourse(course);
        setIsQrModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsQrModalOpen(false);
        setSelectedCourse(null);
    };

    return (
        <div>
            <div className="dashboard-container">
                <Navbar userName={teacherData.name} />
                <div className="main-content">
                    <header className="page-header">
                        <h1>Welcome back, Prof. {teacherData.name.split(' ')[0]}!</h1>
                        <p>Here's a summary of your courses and student attendance.</p>
                    </header>
                    <OverallAttendanceCard percentage={stats.percentage} totalCourses={stats.totalCourses} statusText={stats.statusText} statusColor={stats.statusColor}>
                        <li className="stat-detail-item">
                            <span>Total Students</span>
                            <span>{stats.totalStudents}</span>
                        </li>
                    </OverallAttendanceCard>
                    <section className="courses-section">
                        <h2>Your Courses</h2>
                        <div className="courses-grid">
                            {teacherData.courses.map(course => (
                                <CourseCard key={course.id} course={course} onStartSession={handleStartSession} role='teacher' />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            {isQrModalOpen && <QrCodeModal course={selectedCourse} onClose={handleCloseModal} />}
        </div>
    );
}
export default TeacherDashboard;

