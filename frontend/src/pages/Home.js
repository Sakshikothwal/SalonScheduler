import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #0d0700 0%, #1a0e00 50%, #0d0700 100%)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)',
          pointerEvents: 'none'
        }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 620 }}>
            <p style={{ color: '#c9a84c', fontSize: 13, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 20 }}>
              ✦ Premium Saloon Experience
            </p>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1, color: '#f5ead8', marginBottom: 24, fontWeight: 700
            }}>
              Where Style Meets<br /><em style={{ color: '#c9a84c' }}>Luxury</em>
            </h1>
            <p style={{ color: '#8a7060', fontSize: 17, lineHeight: 1.8, marginBottom: 40, maxWidth: 480 }}>
              Book your appointment with our master stylists and experience the finest hair care in the city. Your transformation awaits.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to="/book" className="btn btn-outline" style={{ fontSize: 15, padding: '14px 36px' }}>
  Book Appointment
</Link>
              <Link to="/services" className="btn btn-outline" style={{ fontSize: 15, padding: '14px 36px' }}>
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#1a0e00', borderTop: '1px solid rgba(201,168,76,0.15)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
        <div className="page-container" style={{ padding: '48px 24px' }}>
          <div className="grid-4">
            {[
              { num: '500+', label: 'Happy Clients' },
              { num: '15+', label: 'Expert Stylists' },
              { num: '8+', label: 'Years Experience' },
              { num: '50+', label: 'Services Offered' },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: '#c9a84c', fontWeight: 700 }}>{num}</div>
                <div style={{ color: '#8a7060', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section style={{ padding: '80px 0' }}>
        <div className="page-container">
          <p style={{ color: '#c9a84c', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 12 }}>What We Offer</p>
          <h2 className="section-title">Our Signature Services</h2>
          <p className="section-subtitle">Crafted with precision, tailored to perfection</p>
          <div className="grid-3">
            {[
              { icon: '✂', title: 'Haircuts & Styling', desc: 'From classic cuts to avant-garde styles, our master barbers craft the perfect look for you.' },
              { icon: '🎨', title: 'Color & Highlights', desc: 'Balayage, ombré, full color — our colorists use premium products for stunning results.' },
              { icon: '✨', title: 'Treatments & Care', desc: 'Keratin, deep conditioning, and scalp treatments to restore your hair\'s natural vitality.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ transition: 'border-color 0.3s, transform 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#f5ead8', marginBottom: 12 }}>{title}</h3>
                <p style={{ color: '#8a7060', lineHeight: 1.7, fontSize: 14 }}>{desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
<section style={{
  background: 'linear-gradient(135deg, #1a0e00, #2a1800)',
  borderTop: '1px solid rgba(201,168,76,0.2)',
  padding: '80px 0'
}}>
  <div className="page-container" style={{ textAlign: 'center' }}>
    <h2 style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: '2.2rem',
      color: '#f5ead8',
      marginBottom: 16
    }}>
      Ready for Your Transformation?
    </h2>

    <p style={{
      color: '#8a7060',
      marginBottom: 36,
      fontSize: 16
    }}>
      Book your appointment today and experience the Luxe difference.
    </p>

    <Link
      to={user ? '/book' : '/register'}
      className="btn btn-primary"
      style={{
        padding: '16px 48px',
        fontSize: 15,
        background: '#c9a84c',
        color: '#0d0700',
        border: '1px solid #c9a84c',
        borderRadius: 4,
        fontWeight: 600,
        letterSpacing: '1px',
        textTransform: 'uppercase'
      }}
    >
      {user ? 'Book Now' : 'Get Started'}
    </Link>
  </div>
</section>

      {/* Footer */}
<footer style={{
  background: '#050200',
  borderTop: '1px solid rgba(201,168,76,0.2)',
  padding: '50px 0'
}}>
  <div
    className="page-container"
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 20
    }}
  >
    <div>
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.5rem',
          color: '#f5ead8',
          marginBottom: 8,
          fontWeight: 600
        }}
      >
        ✦ Luxe Saloon
      </div>

      <p style={{
        color: '#d8c3a5',
        fontSize: 14,
        lineHeight: 1.6,
        maxWidth: 320
      }}>
        Premium salon booking experience with luxury styling,
        beauty care, and appointment management.
      </p>
    </div>

    <div style={{ textAlign: 'right' }}>
      <p style={{
        color: '#f5ead8',
        fontSize: 14,
        marginBottom: 8
      }}>
        Bengaluru, India
      </p>

      <p style={{
        color: '#c9a84c',
        fontSize: 13
      }}>
        © 2024 Luxe Saloon. All rights reserved.
      </p>
    </div>
  </div>
</footer>
    </div>
  );
};

export default Home;
