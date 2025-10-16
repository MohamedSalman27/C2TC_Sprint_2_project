import React from 'react';
import './MallList.css';

const MallList = ({ malls, fetchMalls, setEditingMall }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/mallservice/${id}`, {
        method: 'DELETE',
      });
      fetchMalls();
    } catch (error) {
      console.error('Error deleting mall:', error);
    }
  };

  return (
    <div className="mall-list-container">
      <h2>Mall Records</h2>
      {malls.length === 0 ? (
        <p className="no-data">No malls available.</p>
      ) : (
        <div className="mall-grid">
          {malls.map((mall) => (
            <div key={mall.id} className="mall-card">
              <div className="mall-details">
                <h3>{mall.name}</h3>
                <p><strong>ID:</strong> {mall.id}</p>
                <p><strong>Address:</strong> {mall.address}</p>
                <p><strong>Floor:</strong> {mall.floor}</p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditingMall(mall)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(mall.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MallList;

