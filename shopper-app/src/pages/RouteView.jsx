import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import './RouteView.css';

function RouteView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    loadRoute();
  }, [id]);

  const loadRoute = async () => {
    try {
      const response = await client.get(`/routes/${id}`);
      setRoute(response.data);

      await client.post('/analytics/events', {
        event_type: 'route_viewed',
        route_id: id,
        store_id: response.data.store_id,
      });
    } catch (error) {
      console.error('Failed to load route:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    if (currentStep < route.route_data.items.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    await client.post('/analytics/events', {
      event_type: 'route_completed',
      route_id: id,
      store_id: route.store_id,
    });
    navigate('/');
  };

  if (loading) {
    return <div className="loading">Loading route...</div>;
  }

  if (!route || !route.route_data) {
    return (
      <div className="error-container">
        <p>Route not found or expired</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Lists
        </button>
      </div>
    );
  }

  const items = route.route_data.items || [];
  const currentItem = items[currentStep];

  return (
    <div className="route-view-container">
      <div className="route-header">
        <button onClick={() => navigate('/')} className="btn-back">
          Exit
        </button>
        <div className="route-progress">
          <span>
            Step {currentStep + 1} of {items.length}
          </span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentStep + 1) / items.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="route-info">
        <p className="route-meta">
          Estimated time: {route.route_data.estimated_time_minutes} minutes
        </p>
      </div>

      {currentItem && (
        <div className="current-step">
          <div className="step-number">Step {currentStep + 1}</div>
          <h2 className="item-name">{currentItem.item_name}</h2>

          <div className="location-info">
            <div className="location-detail">
              <span className="label">Aisle:</span>
              <span className="value">
                {currentItem.aisle_number} - {currentItem.aisle_name}
              </span>
            </div>
            {currentItem.bay && (
              <div className="location-detail">
                <span className="label">Bay:</span>
                <span className="value">{currentItem.bay}</span>
              </div>
            )}
            {currentItem.shelf && (
              <div className="location-detail">
                <span className="label">Shelf:</span>
                <span className="value">{currentItem.shelf}</span>
              </div>
            )}
          </div>

          {!currentItem.is_available && (
            <div className="availability-warning">
              This item may be out of stock. Check with staff for alternatives.
            </div>
          )}
        </div>
      )}

      <div className="navigation-buttons">
        <button
          onClick={handlePrevStep}
          disabled={currentStep === 0}
          className="btn-nav"
        >
          Previous
        </button>

        {currentStep < items.length - 1 ? (
          <button onClick={handleNextStep} className="btn-nav btn-next">
            Next
          </button>
        ) : (
          <button onClick={handleComplete} className="btn-complete">
            Complete
          </button>
        )}
      </div>

      <div className="items-overview">
        <h3>All Items</h3>
        <ul className="items-checklist">
          {items.map((item, index) => (
            <li
              key={index}
              className={`checklist-item ${
                index === currentStep ? 'active' : ''
              } ${index < currentStep ? 'completed' : ''}`}
              onClick={() => setCurrentStep(index)}
            >
              <span className="item-sequence">{index + 1}</span>
              <span className="item-name-small">{item.item_name}</span>
              <span className="item-aisle">{item.aisle_number}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RouteView;
