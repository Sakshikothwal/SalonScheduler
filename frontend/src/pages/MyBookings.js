import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/my');
      setBookings(data.bookings);
    } catch (err) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await axios.put(`/api/bookings/${id}/cancel`, { reason: 'Cancelled by customer' });
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '60px 0' }}>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
          <div>
            <p style={{ color: '#c9a84c', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>Your Appointments</p>
            <h1 className="section-title" style={{ marginBottom: 0 }}>My Bookings</h1>
          </div>
          <Link to="/book" className="btn btn-primary">+ New Appointment</Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : bookings.length === 0 ? (
          <div className="empty-state">
            <h3>No bookings yet</h3>
            <p style={{ marginBottom: 24 }}>Book your first appointment and experience the Luxe difference</p>
            <Link to="/book" className="btn btn-primary">Book Now</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {bookings.map(booking => (
              <div key={booking._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8' }}>{booking.service?.name}</h3>
                    <span className={`badge badge-${booking.status}`}>{booking.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 24, color: '#8a7060', fontSize: 14, flexWrap: 'wrap' }}>
                    <span>👤 {booking.staff?.name}</span>
                    <span>📅 {new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span>⏰ {booking.timeSlot}</span>
                    <span style={{ color: '#c9a84c' }}>₹{booking.totalPrice}</span>
                  </div>
                  {booking.notes && <p style={{ color: '#4a3a2a', fontSize: 13, marginTop: 8 }}>Note: {booking.notes}</p>}
                </div>
                {['pending', 'confirmed'].includes(booking.status) && (
                  <button onClick={() => cancelBooking(booking._id)} className="btn btn-sm btn-outline" style={{ borderColor: '#8b2020', color: '#e06060' }}>
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
