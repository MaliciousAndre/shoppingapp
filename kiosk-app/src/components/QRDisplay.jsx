import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import './QRDisplay.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function QRDisplay({ items, onRouteGenerated, onBack, onDone }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [routeData, setRouteData] = useState(null);
  const [qrData, setQrData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    generateRoute();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      onDone();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const generateRoute = async () => {
    setLoading(true);
    setError('');

    try {
      const storesResponse = await axios.get(`${API_BASE_URL}/stores`);
      const store = storesResponse.data[0];

      if (!store) {
        throw new Error('No store configured');
      }

      const listResponse = await axios.post(
        `${API_BASE_URL}/lists`,
        {
          name: 'Kiosk List ' + new Date().toLocaleTimeString(),
          store_id: store.id,
        },
        {
          headers: {
            Authorization: 'Bearer demo_token',
          },
        }
      );

      const listId = listResponse.data.id;

      for (const item of items) {
        await axios.post(
          `${API_BASE_URL}/lists/${listId}/items`,
          {
            item_name: item.name,
            quantity: 1,
          },
          {
            headers: {
              Authorization: 'Bearer demo_token',
            },
          }
        );
      }

      const routeResponse = await axios.post(`${API_BASE_URL}/routes/generate`, {
        list_id: listId,
        store_id: store.id,
      });

      setRouteData(routeResponse.data);
      setQrData({
        route_id: routeResponse.data.route_id,
        type: 'shopping_route',
      });
      onRouteGenerated(routeResponse.data);
    } catch (err) {
      console.error('Route generation error:', err);
      setError(err.response?.data?.error || 'Failed to generate route');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="qr-display-screen">
        <div className="qr-display-content loading-state">
          <h2>Generating Your Route...</h2>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="qr-display-screen">
        <div className="qr-display-content error-state">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={onBack} className="btn-retry">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="qr-display-screen">
      <div className="qr-display-content">
        <div className="qr-header">
          <h2>Your Shopping Route is Ready!</h2>
          <div className="timer">
            Session timeout: {timeLeft}s
          </div>
        </div>

        <div className="qr-main">
          <div className="qr-section">
            <h3>Scan with Your Phone</h3>
            {qrData && (
              <div className="qr-code-container">
                <QRCodeSVG
                  value={JSON.stringify(qrData)}
                  size={300}
                  level="H"
                  includeMargin={true}
                />
              </div>
            )}
            <p className="qr-instructions">
              Open the Shopping Assistant app and scan this QR code to load your
              route
            </p>
          </div>

          <div className="route-summary">
            <h3>Route Summary</h3>
            <div className="summary-stats">
              <div className="stat">
                <div className="stat-value">{items.length}</div>
                <div className="stat-label">Items</div>
              </div>
              <div className="stat">
                <div className="stat-value">
                  {routeData?.route_data?.estimated_time_minutes || 0}
                </div>
                <div className="stat-label">Minutes</div>
              </div>
            </div>

            <div className="route-items">
              <h4>Items in Order:</h4>
              <ol className="items-ordered">
                {routeData?.route_data?.items?.slice(0, 10).map((item, index) => (
                  <li key={index}>
                    {item.item_name} - Aisle {item.aisle_number}
                  </li>
                ))}
                {routeData?.route_data?.items?.length > 10 && (
                  <li>...and {routeData.route_data.items.length - 10} more</li>
                )}
              </ol>
            </div>
          </div>
        </div>

        <div className="qr-footer">
          <button onClick={onDone} className="btn-done">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default QRDisplay;
