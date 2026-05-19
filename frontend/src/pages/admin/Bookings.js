import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminSidebar } from './Dashboard';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetchBookings = async () => {
    try {
      const params = filter ? { status: filter } : {};
      const { data } = await axios.get('/api/bookings', { params });
      setBookings(data.bookings);
    } catch (err) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/bookings/${id}/status`, { status });
      toast.success('Status updated');
      fetchBookings();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '40px 32px', overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#f5ead8' }}>Manage Bookings</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            {['', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                style={{
                  padding: '7px 16px', border: '1px solid',
                  borderColor: filter === s ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                  background: filter === s ? '#c9a84c' : 'transparent',
                  color: filter === s ? '#0d0700' : '#8a7060',
                  borderRadius: 2, fontSize: 12, letterSpacing: '0.06em',
                  textTransform: 'capitalize', cursor: 'pointer'
                }}>{s || 'All'}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ background: 'rgba(201,168,76,0.05)' }}>
                  {['Customer', 'Service', 'Staff', 'Date & Time', 'Amount', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '14px 16px', color: '#8a7060', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id} style={{ borderTop: '1px solid rgba(201,168,76,0.08)' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#f5ead8' }}>{b.customer?.name}</div>
                      <div style={{ color: '#4a3a2a', fontSize: 12 }}>{b.customer?.email}</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#c4b49a' }}>{b.service?.name}</td>
                    <td style={{ padding: '14px 16px', color: '#c4b49a' }}>{b.staff?.name}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#c4b49a' }}>{new Date(b.date).toLocaleDateString('en-IN')}</div>
                      <div style={{ color: '#4a3a2a', fontSize: 12 }}>{b.timeSlot}</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#c9a84c' }}>₹{b.totalPrice}</td>
                    <td style={{ padding: '14px 16px' }}><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                    <td style={{ padding: '14px 16px' }}>
                      {b.status === 'pending' && (
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => updateStatus(b._id, 'confirmed')}
                            style={{ padding: '5px 10px', background: 'rgba(45,122,79,0.2)', border: '1px solid rgba(45,122,79,0.4)', color: '#5dba8a', borderRadius: 2, fontSize: 12, cursor: 'pointer' }}>
                            Confirm
                          </button>
                          <button onClick={() => updateStatus(b._id, 'cancelled')}
                            style={{ padding: '5px 10px', background: 'rgba(139,32,32,0.2)', border: '1px solid rgba(139,32,32,0.4)', color: '#e06060', borderRadius: 2, fontSize: 12, cursor: 'pointer' }}>
                            Cancel
                          </button>
                        </div>
                      )}
                      {b.status === 'confirmed' && (
                        <button onClick={() => updateStatus(b._id, 'completed')}
                          style={{ padding: '5px 10px', background: 'rgba(45,122,79,0.2)', border: '1px solid rgba(45,122,79,0.4)', color: '#5dba8a', borderRadius: 2, fontSize: 12, cursor: 'pointer' }}>
                          Mark Done
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {bookings.length === 0 && (
              <div className="empty-state"><h3>No bookings found</h3></div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;
