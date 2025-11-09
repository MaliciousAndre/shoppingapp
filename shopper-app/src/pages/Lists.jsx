import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import './Lists.css';

function Lists() {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewListForm, setShowNewListForm] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    loadLists();
  }, []);

  const loadLists = async () => {
    try {
      const response = await client.get('/lists');
      setLists(response.data);
    } catch (error) {
      console.error('Failed to load lists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async (e) => {
    e.preventDefault();
    try {
      await client.post('/lists', { name: newListName });
      setNewListName('');
      setShowNewListForm(false);
      loadLists();
    } catch (error) {
      console.error('Failed to create list:', error);
    }
  };

  const handleDeleteList = async (id) => {
    if (!window.confirm('Delete this list?')) return;

    try {
      await client.delete(`/lists/${id}`);
      loadLists();
    } catch (error) {
      console.error('Failed to delete list:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="lists-container">
      <div className="lists-header">
        <h2>My Shopping Lists</h2>
        <button
          className="btn-new-list"
          onClick={() => setShowNewListForm(!showNewListForm)}
        >
          {showNewListForm ? 'Cancel' : 'New List'}
        </button>
      </div>

      {showNewListForm && (
        <form onSubmit={handleCreateList} className="new-list-form">
          <input
            type="text"
            placeholder="List name"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            required
            autoFocus
          />
          <button type="submit" className="btn-primary">
            Create
          </button>
        </form>
      )}

      {lists.length === 0 ? (
        <div className="empty-state">
          <p>No shopping lists yet</p>
          <p>Create your first list to get started</p>
        </div>
      ) : (
        <div className="lists-grid">
          {lists.map((list) => (
            <div key={list.id} className="list-card">
              <Link to={`/lists/${list.id}`} className="list-link">
                <h3>{list.name}</h3>
                {list.store_name && (
                  <p className="store-name">{list.store_name}</p>
                )}
                <p className="list-date">
                  Updated {new Date(list.updated_at).toLocaleDateString()}
                </p>
              </Link>
              <button
                onClick={() => handleDeleteList(list.id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Lists;
