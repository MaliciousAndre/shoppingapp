import React, { useEffect, useState } from 'react';
import './Welcome.css';

function Welcome({ onStart }) {
  const [idleTime, setIdleTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdleTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const resetIdle = () => setIdleTime(0);
    window.addEventListener('click', resetIdle);
    window.addEventListener('touchstart', resetIdle);

    return () => {
      window.removeEventListener('click', resetIdle);
      window.removeEventListener('touchstart', resetIdle);
    };
  }, []);

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to</h1>
        <h2 className="store-name">Shopping Assistant</h2>

        <div className="welcome-features">
          <div className="feature">
            <div className="feature-icon">1</div>
            <p>Enter your shopping list</p>
          </div>
          <div className="feature">
            <div className="feature-icon">2</div>
            <p>Get optimized route</p>
          </div>
          <div className="feature">
            <div className="feature-icon">3</div>
            <p>Scan QR with your phone</p>
          </div>
        </div>

        <button onClick={onStart} className="btn-start">
          Start Shopping
        </button>

        <p className="welcome-footer">
          Touch anywhere to begin your efficient shopping experience
        </p>
      </div>
    </div>
  );
}

export default Welcome;
