import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminSidebar } from './Dashboard';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const EMPTY = { name: '', email: '', phone: '', specializations: '', experience: '', bio: '', workingDays: [], workingHours: { start: '09:00', end: '18:00' } };

const AdminStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchStaff = async () => {
    try { const { data } = await axios.get('/api/staff'); setStaff(data.staff); }
    catch { toast.error('Failed to load staff'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, specializations: typeof form.specializations === 'string' ? form.specializations.split(',').map(s => s.trim()) : form.specializations };
      if (editing) { await axios.put(`/api/staff/${editing}`, payload); toast.success('Staff updated'); }
      else { await axios.post('/api/staff', payload); toast.success('Staff added'); }
      setShowForm(false); setForm(EMPTY); setEditing(null); fetchStaff();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  const editStaff = (s) => {
    setForm({ ...s, specializations: s.specializations.join(', ') });
    setEditing(s._id); setShowForm(true);
  };

  const toggleDay = (day) => {
    setForm(f => ({
      ...f,
      workingDays: f.workingDays.includes(day)
        ? f.workingDays.filter(d => d !== day)
        : [...f.workingDays, day]
    }));
  };

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '40px 32px', overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#f5ead8' }}>Manage Staff</h1>
          <button onClick={() => { setShowForm(!showForm); setForm(EMPTY); setEditing(null); }} className="btn btn-primary btn-sm">
            {showForm ? 'Cancel' : '+ Add Staff'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 32 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8', marginBottom: 24 }}>{editing ? 'Edit Staff' : 'New Staff Member'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                {[
                  { key: 'name', label: 'Full Name', type: 'text' },
                  { key: 'email', label: 'Email', type: 'email' },
                  { key: 'phone', label: 'Phone', type: 'tel' },
                  { key: 'experience', label: 'Experience (years)', type: 'number' },
                ].map(({ key, label, type }) => (
                  <div key={key} className="form-group">
                    <label className="form-label">{label}</label>
                    <input type={type} className="form-input" value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required={key !== 'phone'} />
                  </div>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Specializations (comma-separated)</label>
                <input className="form-input" placeholder="haircut, coloring, styling" value={form.specializations} onChange={e => setForm({ ...form, specializations: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea className="form-input" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Working Days</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                  {DAYS.map(day => (
                    <button type="button" key={day} onClick={() => toggleDay(day)}
                      style={{
                        padding: '6px 14px', border: '1px solid',
                        borderColor: form.workingDays.includes(day) ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                        background: form.workingDays.includes(day) ? '#c9a84c' : 'transparent',
                        color: form.workingDays.includes(day) ? '#0d0700' : '#8a7060',
                        borderRadius: 2, fontSize: 12, cursor: 'pointer'
                      }}>{day.slice(0, 3)}</button>
                  ))}
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Work Start</label>
                  <input type="time" className="form-input" value={form.workingHours.start}
                    onChange={e => setForm({ ...form, workingHours: { ...form.workingHours, start: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Work End</label>
                  <input type="time" className="form-input" value={form.workingHours.end}
                    onChange={e => setForm({ ...form, workingHours: { ...form.workingHours, end: e.target.value } })} />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Staff'}</button>
            </form>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <div className="grid-3">
            {staff.map(s => (
              <div key={s._id} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c9a84c', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', flexShrink: 0 }}>
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ color: '#f5ead8', fontSize: '1rem' }}>{s.name}</h3>
                    <div style={{ color: '#8a7060', fontSize: 12 }}>{s.experience}y exp • ★{s.rating}</div>
                  </div>
                </div>
                <p style={{ color: '#8a7060', fontSize: 13, marginBottom: 10 }}>{s.bio}</p>
                <div style={{ marginBottom: 10 }}>
                  {s.specializations.map(spec => (
                    <span key={spec} style={{ display: 'inline-block', margin: '2px', padding: '2px 8px', background: 'rgba(201,168,76,0.1)', color: '#c9a84c', fontSize: 11, borderRadius: 2 }}>{spec}</span>
                  ))}
                </div>
                <div style={{ color: '#4a3a2a', fontSize: 12, marginBottom: 16 }}>
                  {s.workingHours.start}–{s.workingHours.end} • {s.workingDays.length} days/week
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => editStaff(s)} className="btn btn-outline btn-sm" style={{ flex: 1 }}>Edit</button>
                  <button onClick={async () => { if (window.confirm('Deactivate staff?')) { await axios.delete(`/api/staff/${s._id}`); fetchStaff(); } }}
                    className="btn btn-sm" style={{ flex: 1, background: 'rgba(139,32,32,0.2)', border: '1px solid rgba(139,32,32,0.4)', color: '#e06060' }}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminStaff;
