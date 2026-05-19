import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const Book = () => {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState({ service: null, staff: null, date: '', slot: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    axios.get('/api/services').then(({ data }) => {
      setServices(data.services);
      const preselect = searchParams.get('service');
      if (preselect) {
        const svc = data.services.find(s => s._id === preselect);
        if (svc) { setSelected(p => ({ ...p, service: svc })); setStep(2); }
      }
    });
    axios.get('/api/staff').then(({ data }) => setStaff(data.staff));
  }, []);

  useEffect(() => {
    if (selected.staff && selected.date) {
      setSlotsLoading(true);
      axios.get(`/api/staff/${selected.staff._id}/availability?date=${selected.date}`)
        .then(({ data }) => setSlots(data.slots))
        .catch(console.error)
        .finally(() => setSlotsLoading(false));
    }
  }, [selected.staff, selected.date]);

  const handleBook = async () => {
    setLoading(true);
    try {
      await axios.post('/api/bookings', {
        serviceId: selected.service._id,
        staffId: selected.staff._id,
        date: selected.date,
        timeSlot: selected.slot,
        notes: selected.notes
      });
      toast.success('Appointment booked successfully!');
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  const StepHeader = ({ num, label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: step >= num ? '#c9a84c' : 'rgba(201,168,76,0.1)',
        color: step >= num ? '#0d0700' : '#8a7060', fontSize: 14, fontWeight: 700
      }}>{num}</div>
      <span style={{ color: step >= num ? '#f5ead8' : '#8a7060', fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}>{label}</span>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', padding: '60px 0' }}>
      <div className="page-container" style={{ maxWidth: 800 }}>
        <h1 className="section-title">Book Appointment</h1>
        <p className="section-subtitle">Reserve your slot in just a few steps</p>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 40 }}>
          {[1, 2, 3, 4].map(n => (
            <div key={n} style={{ flex: 1, height: 3, background: step >= n ? '#c9a84c' : 'rgba(201,168,76,0.15)', transition: 'background 0.3s' }} />
          ))}
        </div>

        {/* Step 1: Select Service */}
        <div className="card" style={{ marginBottom: 24 }}>
          <StepHeader num={1} label="Select a Service" />
          {step === 1 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginTop: 20 }}>
              {services.map(svc => (
                <div key={svc._id} onClick={() => { setSelected(p => ({ ...p, service: svc })); setStep(2); }}
                  style={{
                    padding: 16, border: '1px solid',
                    borderColor: selected.service?._id === svc._id ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                    background: selected.service?._id === svc._id ? 'rgba(201,168,76,0.08)' : 'transparent',
                    borderRadius: 4, cursor: 'pointer', transition: 'all 0.2s'
                  }}>
                  <div style={{ color: '#f5ead8', fontWeight: 500, marginBottom: 4 }}>{svc.name}</div>
                  <div style={{ color: '#c9a84c', fontSize: 15, fontFamily: "'Playfair Display', serif" }}>₹{svc.price}</div>
                  <div style={{ color: '#4a3a2a', fontSize: 12, marginTop: 4 }}>⏱ {svc.duration} min</div>
                </div>
              ))}
            </div>
          )}
          {step > 1 && selected.service && (
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#c4b49a' }}>{selected.service.name} — ₹{selected.service.price}</span>
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#c9a84c', fontSize: 13, cursor: 'pointer' }}>Change</button>
            </div>
          )}
        </div>

        {/* Step 2: Select Staff */}
        {step >= 2 && (
          <div className="card" style={{ marginBottom: 24 }}>
            <StepHeader num={2} label="Choose Your Stylist" />
            {step === 2 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginTop: 20 }}>
                {staff.map(s => (
                  <div key={s._id} onClick={() => { setSelected(p => ({ ...p, staff: s })); setStep(3); }}
                    style={{
                      padding: 16, textAlign: 'center', border: '1px solid',
                      borderColor: selected.staff?._id === s._id ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                      background: selected.staff?._id === s._id ? 'rgba(201,168,76,0.08)' : 'transparent',
                      borderRadius: 4, cursor: 'pointer', transition: 'all 0.2s'
                    }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: '50%', background: 'rgba(201,168,76,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 10px', fontSize: '1.3rem', color: '#c9a84c'
                    }}>{s.name.charAt(0)}</div>
                    <div style={{ color: '#f5ead8', fontWeight: 500, fontSize: 14 }}>{s.name}</div>
                    <div style={{ color: '#8a7060', fontSize: 12, marginTop: 4 }}>{s.experience}y experience</div>
                    <div style={{ color: '#c9a84c', fontSize: 12 }}>★ {s.rating}</div>
                  </div>
                ))}
              </div>
            )}
            {step > 2 && selected.staff && (
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#c4b49a' }}>{selected.staff.name}</span>
                <button onClick={() => setStep(2)} style={{ background: 'none', border: 'none', color: '#c9a84c', fontSize: 13, cursor: 'pointer' }}>Change</button>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Pick Date & Slot */}
        {step >= 3 && (
          <div className="card" style={{ marginBottom: 24 }}>
            <StepHeader num={3} label="Pick Date & Time" />
            {step === 3 && (
              <div style={{ marginTop: 20 }}>
                <div className="form-group">
                  <label className="form-label">Select Date</label>
                  <input type="date" className="form-input" min={new Date().toISOString().split('T')[0]}
                    value={selected.date} onChange={e => setSelected(p => ({ ...p, date: e.target.value, slot: '' }))} />
                </div>

                {selected.date && (
                  <div>
                    <label className="form-label">Available Time Slots</label>
                    {slotsLoading ? (
                      <div style={{ textAlign: 'center', padding: 20 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
                    ) : (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {slots.map(({ time, available }) => (
                          <button key={time} disabled={!available}
                            onClick={() => { setSelected(p => ({ ...p, slot: time })); setStep(4); }}
                            style={{
                              padding: '8px 16px', border: '1px solid',
                              borderColor: selected.slot === time ? '#c9a84c' : available ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.05)',
                              background: selected.slot === time ? '#c9a84c' : 'transparent',
                              color: selected.slot === time ? '#0d0700' : available ? '#c4b49a' : '#2a2010',
                              borderRadius: 2, cursor: available ? 'pointer' : 'not-allowed', fontSize: 13, transition: 'all 0.2s'
                            }}>{time}</button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            {step > 3 && selected.slot && (
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#c4b49a' }}>{selected.date} at {selected.slot}</span>
                <button onClick={() => setStep(3)} style={{ background: 'none', border: 'none', color: '#c9a84c', fontSize: 13, cursor: 'pointer' }}>Change</button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Confirm */}
        {step >= 4 && (
          <div className="card">
            <StepHeader num={4} label="Confirm Booking" />
            <div style={{ marginTop: 20 }}>
              <div style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 4, padding: 20, marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#f5ead8', marginBottom: 16 }}>Booking Summary</h3>
                {[
                  ['Service', selected.service?.name],
                  ['Price', `₹${selected.service?.price}`],
                  ['Duration', `${selected.service?.duration} minutes`],
                  ['Stylist', selected.staff?.name],
                  ['Date', selected.date],
                  ['Time', selected.slot],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
                    <span style={{ color: '#8a7060', fontSize: 14 }}>{label}</span>
                    <span style={{ color: '#f5ead8', fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0' }}>
                  <span style={{ color: '#c9a84c', fontWeight: 600 }}>Total</span>
                  <span style={{ color: '#c9a84c', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem' }}>₹{selected.service?.price}</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Special Notes (Optional)</label>
                <textarea className="form-input" rows={3} placeholder="Any special requests or notes..."
                  value={selected.notes} onChange={e => setSelected(p => ({ ...p, notes: e.target.value }))}
                  style={{ resize: 'vertical' }} />
              </div>

              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleBook} disabled={loading}>
                {loading ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Book;
