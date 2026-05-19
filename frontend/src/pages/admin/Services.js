import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminSidebar } from './Dashboard';

const EMPTY = { name: '', category: 'haircut', price: '', duration: '', description: '' };

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    try {
      const { data } = await axios.get('/api/services');
      setServices(data.services);
    } catch { toast.error('Failed to load services'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await axios.put(`/api/services/${editing}`, form);
        toast.success('Service updated');
      } else {
        await axios.post('/api/services', form);
        toast.success('Service created');
      }
      setShowForm(false); setForm(EMPTY); setEditing(null);
      fetchServices();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const editService = (s) => {
    setForm({ name: s.name, category: s.category, price: s.price, duration: s.duration, description: s.description || '' });
    setEditing(s._id); setShowForm(true);
  };

  const deleteService = async (id) => {
    if (!window.confirm('Deactivate this service?')) return;
    try { await axios.delete(`/api/services/${id}`); toast.success('Service deactivated'); fetchServices(); }
    catch { toast.error('Failed to deactivate'); }
  };

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '40px 32px', overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#f5ead8' }}>Manage Services</h1>
          <button onClick={() => { setShowForm(!showForm); setForm(EMPTY); setEditing(null); }} className="btn btn-primary btn-sm">
            {showForm ? 'Cancel' : '+ Add Service'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 32 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8', marginBottom: 24 }}>{editing ? 'Edit Service' : 'New Service'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Service Name</label>
                  <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {['haircut', 'coloring', 'styling', 'treatment', 'beard', 'facial', 'other'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input type="number" className="form-input" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration (minutes)</label>
                  <input type="number" className="form-input" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Service'}</button>
            </form>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <div className="grid-3">
            {services.map(s => (
              <div key={s._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', padding: '3px 10px', borderRadius: 2, fontSize: 11, textTransform: 'capitalize' }}>{s.category}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", color: '#c9a84c', fontSize: '1.2rem' }}>₹{s.price}</span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8', marginBottom: 8 }}>{s.name}</h3>
                <p style={{ color: '#8a7060', fontSize: 13, marginBottom: 12 }}>{s.description}</p>
                <p style={{ color: '#4a3a2a', fontSize: 12, marginBottom: 16 }}>⏱ {s.duration} minutes</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => editService(s)} className="btn btn-outline btn-sm" style={{ flex: 1 }}>Edit</button>
                  <button onClick={() => deleteService(s._id)} className="btn btn-sm" style={{ flex: 1, background: 'rgba(139,32,32,0.2)', border: '1px solid rgba(139,32,32,0.4)', color: '#e06060' }}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminServices;
