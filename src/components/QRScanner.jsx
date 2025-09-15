import { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import './QRScanner.css';

const QRScanner = ({ onScanSuccess, onClose, scanError }) => {
  const [internalError, setInternalError] = useState('');

  const handleDecode = (result) => {
    console.log("Raw scanner result:", result);
    const decodedText = result[0]?.rawValue;

    if (decodedText) {
      setInternalError(''); 
      onScanSuccess(decodedText);
    }
  };

  const handleScannerError = (error) => {
    console.error("Scanner Error:", error?.message);
    setInternalError("Scanner error. Please check camera permissions and try again.");
  };

  return (
    <div className="qr-scanner-overlay">
      <div className="scanner-container">
        <Scanner
          onScan={handleDecode}
          onError={handleScannerError}
          components={{
            finder: false,
          }}
          styles={{
            container: {
              width: '100%',
              paddingTop: '100%',
              position: 'relative',
            },
            video: {
              position: 'absolute',
              top: '0',
              left: '0',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }
          }}
        />
        <div className="scanner-box"></div>
        <p className="scanner-prompt">Align QR code within the frame</p>
        {(scanError || internalError) && (
          <p className="scanner-error">{scanError || internalError}</p>
        )}

      </div>
      <button className="close-scanner-button" onClick={onClose}>
        Cancel
      </button>
    </div>
  );
};

export default QRScanner;