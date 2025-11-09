import React, { useState } from 'react';
import './ListInput.css';

function ListInput({ onSubmit, onBack }) {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState([]);

  const handleAddItems = () => {
    if (!inputText.trim()) return;

    const newItems = inputText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line, index) => ({
        id: Date.now() + index,
        name: line,
      }));

    setItems([...items, ...newItems]);
    setInputText('');
  };

  const handleRemoveItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    if (items.length === 0) {
      alert('Please add at least one item');
      return;
    }
    onSubmit(items);
  };

  return (
    <div className="list-input-screen">
      <div className="list-input-content">
        <div className="input-header">
          <button onClick={onBack} className="btn-back">
            Back
          </button>
          <h2>Enter Your Shopping List</h2>
        </div>

        <div className="input-section">
          <div className="input-area">
            <h3>Add Items</h3>
            <p className="input-hint">
              Enter items one per line, or separate with commas
            </p>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Example:&#10;Milk&#10;Bread&#10;Eggs&#10;Bananas"
              rows={10}
              className="list-textarea"
            />
            <button onClick={handleAddItems} className="btn-add-items">
              Add to List
            </button>
          </div>

          <div className="items-display">
            <div className="items-header">
              <h3>Your List ({items.length} items)</h3>
              {items.length > 0 && (
                <button onClick={() => setItems([])} className="btn-clear">
                  Clear All
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="empty-list">
                <p>No items yet</p>
                <p>Add items using the form on the left</p>
              </div>
            ) : (
              <ul className="items-list">
                {items.map((item) => (
                  <li key={item.id} className="item-row">
                    <span>{item.name}</span>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="btn-remove-item"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="input-footer">
          <button
            onClick={handleSubmit}
            className="btn-generate-route"
            disabled={items.length === 0}
          >
            Generate Route ({items.length} items)
          </button>
        </div>
      </div>
    </div>
  );
}

export default ListInput;
