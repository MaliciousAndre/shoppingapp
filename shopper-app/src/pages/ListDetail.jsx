import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import './ListDetail.css';

function ListDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [list, setList] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItemName, setNewItemName] = useState('');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadList();
  }, [id]);

  const loadList = async () => {
    try {
      const response = await client.get(`/lists/${id}`);
      setList(response.data);
      setItems(response.data.items || []);
    } catch (error) {
      console.error('Failed to load list:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    try {
      await client.post(`/lists/${id}/items`, {
        item_name: newItemName,
        quantity: 1,
      });
      setNewItemName('');
      loadList();
    } catch (error) {
      console.error('Failed to add item:', error);
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      await client.delete(`/lists/${id}/items/${itemId}`);
      loadList();
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  const handleGenerateRoute = async () => {
    if (!list.store_id) {
      alert('Please select a store first');
      return;
    }

    setGenerating(true);
    try {
      const response = await client.post('/routes/generate', {
        list_id: id,
        store_id: list.store_id,
      });

      navigate(`/route/${response.data.route_id}`);
    } catch (error) {
      console.error('Failed to generate route:', error);
      alert(error.response?.data?.error || 'Failed to generate route');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!list) {
    return <div className="error">List not found</div>;
  }

  return (
    <div className="list-detail-container">
      <div className="list-detail-header">
        <button onClick={() => navigate('/')} className="btn-back">
          Back
        </button>
        <h2>{list.name}</h2>
        {list.store_name && <p className="store-info">{list.store_name}</p>}
      </div>

      <form onSubmit={handleAddItem} className="add-item-form">
        <input
          type="text"
          placeholder="Add item (e.g., Milk, Bread)"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
        />
        <button type="submit" className="btn-add">
          Add
        </button>
      </form>

      {items.length === 0 ? (
        <div className="empty-items">
          <p>No items in this list</p>
        </div>
      ) : (
        <>
          <ul className="items-list">
            {items.map((item) => (
              <li key={item.id} className="item-row">
                <div className="item-info">
                  <span className="item-name">
                    {item.item_name || item.name}
                  </span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="list-actions">
            <button
              onClick={handleGenerateRoute}
              className="btn-generate"
              disabled={generating}
            >
              {generating ? 'Generating Route...' : 'Generate Shopping Route'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ListDetail;
