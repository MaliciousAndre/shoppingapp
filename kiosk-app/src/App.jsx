import React, { useState } from 'react';
import Welcome from './components/Welcome';
import ListInput from './components/ListInput';
import QRDisplay from './components/QRDisplay';
import './App.css';

function App() {
  const [step, setStep] = useState('welcome');
  const [listItems, setListItems] = useState([]);
  const [routeData, setRouteData] = useState(null);

  const handleStartShopping = () => {
    setStep('input');
  };

  const handleListSubmit = (items) => {
    setListItems(items);
    setStep('qr');
  };

  const handleRouteGenerated = (data) => {
    setRouteData(data);
  };

  const handleReset = () => {
    setStep('welcome');
    setListItems([]);
    setRouteData(null);
  };

  return (
    <div className="kiosk-app">
      {step === 'welcome' && <Welcome onStart={handleStartShopping} />}
      {step === 'input' && (
        <ListInput onSubmit={handleListSubmit} onBack={handleReset} />
      )}
      {step === 'qr' && (
        <QRDisplay
          items={listItems}
          onRouteGenerated={handleRouteGenerated}
          onBack={() => setStep('input')}
          onDone={handleReset}
        />
      )}
    </div>
  );
}

export default App;
