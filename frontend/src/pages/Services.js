import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const CATEGORIES = ['all', 'haircut', 'coloring', 'styling', 'treatment', 'beard', 'facial', 'other'];

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchServices();
  }, [category]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const params = category !== 'all' ? { category } : {};
      const { data } = await axios.get('/api/services', { params });
      setServices(data.services);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '60px 0' }}>
      <div className="page-container">
        <p style={{ color: '#c9a84c', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 12 }}>What We Offer</p>
        <h1 className="section-title">Our Services</h1>
        <p className="section-subtitle">Premium treatments crafted for your unique style</p>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              style={{
                padding: '8px 20px', border: '1px solid',
                borderColor: category === cat ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                background: category === cat ? '#c9a84c' : 'transparent',
                color: category === cat ? '#0d0700' : '#8a7060',
                borderRadius: 2, fontSize: 12, letterSpacing: '0.08em',
                textTransform: 'capitalize', cursor: 'pointer', transition: 'all 0.2s'
              }}>
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : services.length === 0 ? (
          <div className="empty-state"><h3>No services found</h3></div>
        ) : (
          <div className="grid-3">
            {services.map(service => (
              <div key={service._id} className="card" style={{ transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{
                    padding: '4px 10px', background: 'rgba(201,168,76,0.1)',
                    color: '#c9a84c', fontSize: 11, letterSpacing: '0.08em',
                    textTransform: 'capitalize', borderRadius: 2
                  }}>{service.category}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#c9a84c' }}>
                    ₹{service.price}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#f5ead8', marginBottom: 10 }}>{service.name}</h3>
                <p style={{ color: '#8a7060', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{service.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#4a3a2a', fontSize: 13 }}>⏱ {service.duration} mins</span>
                  <Link to={`/book?service=${service._id}`} className="btn btn-outline btn-sm">Book Now</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
