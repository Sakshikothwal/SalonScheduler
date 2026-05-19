import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate(data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#c9a84c', marginBottom: 8 }}>✦ Luxe Saloon</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#f5ead8', marginBottom: 8 }}>Welcome Back</h1>
          <p style={{ color: '#8a7060' }}>Sign in to your account</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="your@email.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" className="form-input" placeholder="••••••••"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 24, color: '#8a7060', fontSize: 14 }}>
            Don't have an account? <Link to="/register" style={{ color: '#c9a84c' }}>Register</Link>
          </div>
        </div>

        <div style={{ marginTop: 20, padding: 16, background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 4 }}>
          <p style={{ color: '#8a7060', fontSize: 12, textAlign: 'center', marginBottom: 8 }}>Demo Credentials</p>
          <p style={{ color: '#c4b49a', fontSize: 13 }}>Admin: admin@saloon.com / admin123</p>
          <p style={{ color: '#c4b49a', fontSize: 13 }}>Customer: john@example.com / customer123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
