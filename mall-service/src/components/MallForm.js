import React, { useState, useEffect } from 'react';
import './MallForm.css';

const MallForm = ({ fetchMalls, editingMall, setEditingMall }) => {
  const [id, setId] = useState('');
  const [address, setAddress] = useState('');
  const [floor, setFloor] = useState('');
  const [name, setName] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (editingMall) {
      setId(editingMall.id);
      setAddress(editingMall.address);
      setFloor(editingMall.floor);
      setName(editingMall.name);
    } else {
      setId('');
      setAddress('');
      setFloor('');
      setName('');
    }
  }, [editingMall]);

  // Submit form (POST/PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const mall = { id, address, floor, name };

    try {
      const url = editingMall
        ? `http://localhost:8080/mallservice/${id}`
        : 'http://localhost:8080/mallservice';

      const method = editingMall ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mall),
      });

      fetchMalls();
      setEditingMall(null);

      setId('');
      setAddress('');
      setFloor('');
      setName('');
    } catch (error) {
      console.error('Error saving mall:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingMall ? 'Edit Mall' : 'Add Mall'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Mall ID"
          required
          disabled={!!editingMall}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Mall Name"
          required
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Mall Address"
          required
        />
        <input
          type="number"
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
          placeholder="Number of Floors"
          required
        />
        <button type="submit">
          {editingMall ? 'Update Mall' : 'Add Mall'}
        </button>
      </form>
    </div>
  );
};

export default MallForm;

