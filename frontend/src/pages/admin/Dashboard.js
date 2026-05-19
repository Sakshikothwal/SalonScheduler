import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminSidebar = () => (
  <div style={{ width: 220, background: '#1a0e00', borderRight: '1px solid rgba(201,168,76,0.15)', minHeight: 'calc(100vh - 64px)', padding: '32px 0', flexShrink: 0 }}>
    <div style={{ padding: '0 24px', marginBottom: 32 }}>
      <p style={{ color: '#c9a84c', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Admin Panel</p>
    </div>
    {[
      { to: '/admin', label: '📊 Dashboard' },
      { to: '/admin/bookings', label: '📅 Bookings' },
      { to: '/admin/services', label: '✂ Services' },
      { to: '/admin/staff', label: '👥 Staff' },
    ].map(({ to, label }) => (
      <Link key={to} to={to} style={{
        display: 'block', padding: '12px 24px', color: '#8a7060',
        textDecoration: 'none', fontSize: 14, transition: 'all 0.2s',
        borderLeft: '2px solid transparent'
      }}
        onMouseEnter={e => { e.currentTarget.style.color = '#c9a84c'; e.currentTarget.style.borderLeftColor = '#c9a84c'; }}
        onMouseLeave={e => { e.currentTarget.style.color = '#8a7060'; e.currentTarget.style.borderLeftColor = 'transparent'; }}>
        {label}
      </Link>
    ))}
  </div>
);

const StatCard = ({ label, value, sub }) => (
  <div className="card" style={{ textAlign: 'center' }}>
    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#c9a84c', fontWeight: 700 }}>{value}</div>
    <div style={{ color: '#f5ead8', fontWeight: 500, marginTop: 4 }}>{label}</div>
    {sub && <div style={{ color: '#8a7060', fontSize: 12, marginTop: 4 }}>{sub}</div>}
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/admin/stats')
      .then(({ data }) => setStats(data.stats))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '40px 32px', overflow: 'auto' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#f5ead8', marginBottom: 32 }}>Dashboard</h1>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : stats && (
          <>
            <div className="grid-4" style={{ marginBottom: 32 }}>
              <StatCard label="Total Bookings" value={stats.bookings.total} />
              <StatCard label="Pending" value={stats.bookings.pending} sub="Awaiting confirmation" />
              <StatCard label="Total Revenue" value={`₹${stats.revenue.toLocaleString()}`} sub="From completed bookings" />
              <StatCard label="Customers" value={stats.customers} />
            </div>

            <div className="grid-3" style={{ marginBottom: 32 }}>
              <StatCard label="Confirmed" value={stats.bookings.confirmed} />
              <StatCard label="Completed" value={stats.bookings.completed} />
              <StatCard label="Cancelled" value={stats.bookings.cancelled} />
            </div>

            <div className="card">
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8', marginBottom: 20 }}>Recent Bookings</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                  <thead>
                    <tr>
                      {['Customer', 'Service', 'Staff', 'Date', 'Amount', 'Status'].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: '#8a7060', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentBookings.map(b => (
                      <tr key={b._id}>
                        <td style={{ padding: '12px', color: '#c4b49a', borderBottom: '1px solid rgba(201,168,76,0.05)' }}>{b.customer?.name}</td>
                        <td style={{ padding: '12px', color: '#c4b49a', borderBottom: '1px solid rgba(201,168,76,0.05)' }}>{b.service?.name}</td>
                        <td style={{ padding: '12px', color: '#c4b49a', borderBottom: '1px solid rgba(201,168,76,0.05)' }}>{b.staff?.name}</td>
                        <td style={{ padding: '12px', color: '#c4b49a', borderBottom: '1px solid rgba(201,168,76,0.05)' }}>{new Date(b.date).toLocaleDateString('en-IN')}</td>
                        <td style={{ padding: '12px', color: '#c9a84c', borderBottom: '1px solid rgba(201,168,76,0.05)' }}>₹{b.service?.price}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid rgba(201,168,76,0.05)' }}><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 16 }}>
                <Link to="/admin/bookings" style={{ color: '#c9a84c', fontSize: 13 }}>View all bookings →</Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export { AdminSidebar };
export default Dashboard;
