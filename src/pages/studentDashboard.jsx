import { useState, useEffect } from 'react';
import './styles.css'; 
import { student as mockStudent, courses as mockCourses } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import Navbar from '../components/Navbar';
import QRScanner from '../components/QRScanner'; 
import OverallAttendanceCard from '../components/overall-attendance-card';

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [overallStats, setOverallStats] = useState({ percentage: 0, totalCourses: 0 });
  const [loading, setLoading] = useState(true);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  useEffect(() => {
    setStudent(mockStudent);
    setCourses(mockCourses);

    let totalAttended = 0;
    let totalClasses = 0;
    mockCourses.forEach(c => {
      totalAttended += c.attended;
      totalClasses += c.total;
    });
    const overallPercentage = Math.round((totalAttended / totalClasses) * 100);
    setOverallStats({ percentage: overallPercentage, totalCourses: mockCourses.length });
    
    setLoading(false);
  }, []);
  const handleScanSuccess = (data) => {
    console.log("QR Code Data:", data);
    alert(`Scanned successfully! Data: ${data}`);
    setIsScannerOpen(false); 
  };

  const handleScanError = (error) => {
    console.error("QR Scan Error:", error);
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  const getAttendanceInfo = (p) => {
        if (p >= 95) {
            return {
                statusText: 'Excellent',
                statusColor: 'var(--green)',
                targetDisplay: 'Maintain'
            };
        } else if (p >= 85) {
            return {
                statusText: 'Good',
                statusColor: 'var(--green)',
                targetDisplay: '95%'
            };
        } else if (p >= 75) {
            return {
                statusText: 'Improving',
                statusColor: 'var(--yellow)',
                targetDisplay: '85%'
            };
        } else {
            return {
                statusText: 'Needs Improvement',
                statusColor: 'var(--red)',
                targetDisplay: '75%'
            };
        }
    };

  const attendanceInfo = getAttendanceInfo(overallStats.percentage);

  return (
    <div className="dashboard-container">
      {isScannerOpen && (
        <QRScanner 
          onScanSuccess={handleScanSuccess}
          onScanError={handleScanError}
          onClose={() => setIsScannerOpen(false)} 
        />
      )}
       <Navbar userName={student.name}>  
        <button 
          className="action-button primary" 
          onClick={() => setIsScannerOpen(true)}  
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24" width="20" fill="currentColor"><path d="M0 0h24v24H0z" fill="none"></path><path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zm8-12v8h8V3h-8zm6 6h-4V5h4v4zm-6 8h8v-8h-8v8zm2-6h4v4h-4v-4z"></path></svg>
          &nbsp;Scan QR
        </button>
      </Navbar>
      <div className="main-content">
        <header className="page-header">
          <h1>Welcome back, {student.name.split(' ')[0]}!</h1>
          <p>Track your attendance and stay on top of your courses.</p>
        </header>
        <OverallAttendanceCard percentage={overallStats.percentage} statusColor={attendanceInfo.statusColor} statusText={attendanceInfo.statusText} totalCourses={overallStats.totalCourses}>
          <li className="stat-detail-item">
            <span>Target</span>
            <span>{attendanceInfo.targetDisplay}</span>
          </li>
        </OverallAttendanceCard>
        <section className="courses-section">
          <h2>Your Courses</h2>
          <div className="courses-grid">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default StudentDashboard;