import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import './QRScanner.css';

function QRScanner() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [scanner, setScanner] = useState(null);

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.stop().catch(console.error);
      }
    };
  }, [scanner]);

  const startScanning = async () => {
    setError('');
    setScanning(true);

    try {
      const html5QrCode = new Html5Qrcode('qr-reader');
      setScanner(html5QrCode);

      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          try {
            const data = JSON.parse(decodedText);
            if (data.type === 'shopping_route' && data.route_id) {
              html5QrCode.stop();
              navigate(`/route/${data.route_id}`);
            } else {
              setError('Invalid QR code');
            }
          } catch (err) {
            setError('Invalid QR code format');
          }
        },
        (errorMessage) => {
        }
      );
    } catch (err) {
      setError('Failed to start camera: ' + err.message);
      setScanning(false);
    }
  };

  const stopScanning = () => {
    if (scanner) {
      scanner.stop().then(() => {
        setScanning(false);
        setScanner(null);
      });
    }
  };

  return (
    <div className="qr-scanner-container">
      <h2>Scan Kiosk QR Code</h2>
      <p className="scanner-instructions">
        Scan the QR code displayed on the in-store kiosk to load your shopping
        route
      </p>

      {error && <div className="error-message">{error}</div>}

      <div id="qr-reader" className="qr-reader"></div>

      <div className="scanner-actions">
        {!scanning ? (
          <button onClick={startScanning} className="btn-start-scan">
            Start Scanning
          </button>
        ) : (
          <button onClick={stopScanning} className="btn-stop-scan">
            Stop Scanning
          </button>
        )}
      </div>

      <div className="scanner-help">
        <p>Or enter route ID manually:</p>
        <input
          type="text"
          placeholder="Route ID"
          onKeyPress={(e) => {
            if (e.key === 'Enter' && e.target.value) {
              navigate(`/route/${e.target.value}`);
            }
          }}
        />
      </div>
    </div>
  );
}

export default QRScanner;
