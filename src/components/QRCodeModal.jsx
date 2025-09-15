import React, { useState, useEffect } from 'react';

const QrCodeModal = ({ course, onClose }) => {
    const [qrSvg, setQrSvg] = useState('');
    useEffect(() => {
        if (course && window.QRCode) {
            const qrData = JSON.stringify({ courseId: course.id, courseName: course.name, timestamp: Date.now() });
            window.QRCode.toString(qrData, { type: 'svg', width: 256, margin: 1 }, (err, svg) => {
                if (err) { console.error("QR Code generation failed:", err); return; }
                setQrSvg(svg);
            });
        }
    }, [course]);

    if (!course) return null;
    return (
        <div className="qr-modal-overlay" onClick={onClose}>
            <div className="qr-modal-content" onClick={(e) => e.stopPropagation()}>
                <h3 className="qr-modal-header">Live Attendance Session</h3>
                <p className="qr-modal-subheader">Students can scan this code for <strong>{course.name}</strong> to mark their attendance.</p>
                <div className="qr-code-container">
                    {qrSvg ? <div dangerouslySetInnerHTML={{ __html: qrSvg }} /> : <p>Generating QR Code...</p>}
                </div>
                <button className="card-action-button qr-modal-close-btn" onClick={onClose}>End Session</button>
            </div>
        </div>
    );
};

export default QrCodeModal;