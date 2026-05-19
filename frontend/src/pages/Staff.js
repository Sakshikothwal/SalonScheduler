import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/staff')
      .then(({ data }) => setStaff(data.staff))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const renderStars = (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));

  return (
    <div style={{ minHeight: '100vh', padding: '60px 0' }}>
      <div className="page-container">
        <p style={{ color: '#c9a84c', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 12 }}>The Experts</p>
        <h1 className="section-title">Meet Our Team</h1>
        <p className="section-subtitle">Master stylists dedicated to your perfect look</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <div className="grid-3">
            {staff.map(member => (
              <div key={member._id} className="card" style={{ transition: 'all 0.3s', textAlign: 'center' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}>

                <div style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2a1800, #1a0e00)',
                  border: '2px solid rgba(201,168,76,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px', fontSize: '2rem'
                }}>
                  {member.name.charAt(0)}
                </div>

                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#f5ead8', marginBottom: 4 }}>{member.name}</h3>

                <div style={{ color: '#c9a84c', fontSize: 14, marginBottom: 8 }}>
                  {renderStars(member.rating)} <span style={{ color: '#8a7060', fontSize: 12 }}>({member.totalReviews} reviews)</span>
                </div>

                <p style={{ color: '#8a7060', fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{member.bio}</p>

                <div style={{ marginBottom: 16 }}>
                  {member.specializations.map(s => (
                    <span key={s} style={{
                      display: 'inline-block', margin: '3px',
                      padding: '3px 10px', background: 'rgba(201,168,76,0.1)',
                      color: '#c9a84c', fontSize: 11, borderRadius: 2,
                      textTransform: 'capitalize', letterSpacing: '0.05em'
                    }}>{s}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#4a3a2a' }}>
                  <span>📅 {member.workingDays.slice(0, 2).join(', ')}...</span>
                  <span>⏰ {member.workingHours.start}–{member.workingHours.end}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Staff;
