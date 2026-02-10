import React from 'react';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import { useEffect, useState } from 'react';
import API from '../utils/Api';
import { resolveImageUrl } from '../utils/image';

export default function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    setError('');
    try {
      const res = await API.get('/search/all');
      setItems(res.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try {
      await API.delete(`/delete/${id}`);
      setItems((s) => s.filter((i) => String(i._id) !== String(id)));
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const startEdit = (item) => {
    setEditingId(item._id);
    setEditForm({
      name: item.name || item.pharmacyName || '',
      Medicine: item.Medicine || '',
      Generic: item.Generic || '',
      place: item.place || '',
      contact: item.contact || '',
      price: item.price || ''
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleUpdate = async (id) => {
    try {
      await API.put(`/update/${id}`, editForm);
      setItems((s) => s.map((it) => (String(it._id) === String(id) ? { ...it, ...editForm } : it)));
      cancelEdit();
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed');
    }
  };

  useEffect(() => { fetchAll(); }, []);

  return (
    <div>
      <Navigation />
      <div style={{ padding: 20 }}>
        <h2>Admin Dashboard</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button onClick={fetchAll} style={{ marginBottom: 12 }}>Refresh</button>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 12 }}>
          {items.map((it) => (
            <div key={it._id} style={{ border: '1px solid #ddd', padding: 12 }}>
              {editingId === it._id ? (
                <div>
                  <input name="name" value={editForm.name} onChange={handleEditChange} placeholder="Name" />
                  <input name="Medicine" value={editForm.Medicine} onChange={handleEditChange} placeholder="Medicine" />
                  <input name="Generic" value={editForm.Generic} onChange={handleEditChange} placeholder="Generic" />
                  <input name="place" value={editForm.place} onChange={handleEditChange} placeholder="Place" />
                  <input name="contact" value={editForm.contact} onChange={handleEditChange} placeholder="Contact" />
                  <div style={{ marginTop: 8 }}>
                    <button onClick={() => handleUpdate(it._id)} style={{ marginRight: 8 }}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <h4>{it.name || it.pharmacyName || 'Unnamed'}</h4>
                  {resolveImageUrl(it) && (
                    <img src={resolveImageUrl(it)} alt="item" style={{ maxWidth: 120, display: 'block', marginBottom: 8 }} />
                  )}
                  <p>Medicine: {it.Medicine}</p>
                  <p>Generic: {it.Generic}</p>
                  <p>Place: {it.place}</p>
                  <p>Contact: {it.contact}</p>
                  <div style={{ marginTop: 8 }}>
                    <button onClick={() => startEdit(it)} style={{ marginRight: 8 }}>Edit</button>
                    <button onClick={() => handleDelete(it._id)} style={{ marginRight: 8 }}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
