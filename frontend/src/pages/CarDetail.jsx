import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './CarDetail.css';

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImg, setActiveImg] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    axios.get(`/api/cars/${id}`)
      .then(r => { setCar(r.data); })
      .catch(() => setError('Car not found or has been removed.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div className="spinner" />
    </div>
  );

  if (error || !car) return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16 }}>
      <div style={{ fontSize: 48 }}>🚫</div>
      <p style={{ color:'var(--text2)' }}>{error || 'Car not found'}</p>
      <Link to="/browse" className="btn btn-outline">Back to Browse</Link>
    </div>
  );

  const fmtPrice = p => `₹${Number(p).toLocaleString('en-IN')}`;
  const fmtKm = k => `${Number(k).toLocaleString('en-IN')} km`;
  const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' });

  const specs = [
    { label: 'Brand',        value: car.brand },
    { label: 'Model',        value: car.model },
    { label: 'Variant',      value: car.variant },
    { label: 'Year',         value: car.year },
    { label: 'Body Type',    value: car.bodyType },
    { label: 'Color',        value: car.color },
    { label: 'Fuel Type',    value: car.fuelType },
    { label: 'Transmission', value: car.transmission },
    { label: 'Mileage',      value: fmtKm(car.mileage) },
    { label: 'Owners',       value: `${car.owners} Previous Owner${car.owners > 1 ? 's' : ''}` },
    { label: 'Condition',    value: car.condition },
    { label: 'City',         value: car.city },
  ];

  return (
    <div className="detail-page page-enter">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <div className="detail-breadcrumb-inner">
          <Link to="/">Home</Link> <span>/</span>
          <Link to="/browse">Browse</Link> <span>/</span>
          <span>{car.brand} {car.model}</span>
        </div>
      </div>

      <div className="detail-container">
        {/* LEFT — Images */}
        <div className="detail-images">
          <div className="detail-main-img">
            {car.images.length > 0
              ? <img src={car.images[activeImg]} alt={`${car.brand} ${car.model}`} />
              : <div className="no-img-placeholder">NO IMAGE</div>
            }
            <div className="img-counter">{activeImg + 1} / {car.images.length}</div>
          </div>
          {car.images.length > 1 && (
            <div className="detail-thumbs">
              {car.images.map((img, i) => (
                <button
                  key={i}
                  className={`thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt={`View ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT — Info */}
        <div className="detail-info">
          <div className="detail-brand">{car.brand}</div>
          <h1 className="detail-title">{car.model} <span>{car.variant}</span></h1>
          <div className="detail-year-badges">
            <span className="tag">{car.year}</span>
            <span className={`badge badge-${car.condition === 'Excellent' ? 'success' : car.condition === 'Good' ? 'accent' : 'warn'}`}>
              {car.condition}
            </span>
            {car.hasAccident && <span className="badge badge-danger">Accident Reported</span>}
            <span className="badge badge-accent">{car.fuelType}</span>
          </div>
          <div className="detail-price">{fmtPrice(car.price)}</div>

          <div className="detail-quick-specs">
            <div className="qs-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              <div><div className="qs-val">{fmtKm(car.mileage)}</div><div className="qs-lbl">Odometer</div></div>
            </div>
            <div className="qs-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              <div><div className="qs-val">{car.transmission}</div><div className="qs-lbl">Gearbox</div></div>
            </div>
            <div className="qs-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
              <div><div className="qs-val">{car.owners}</div><div className="qs-lbl">Owner{car.owners > 1 ? 's' : ''}</div></div>
            </div>
            <div className="qs-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <div><div className="qs-val">{car.city}</div><div className="qs-lbl">Location</div></div>
            </div>
          </div>

          {/* Seller card */}
          <div className="seller-card">
            <div className="seller-card-header">
              <div className="seller-avatar">
                {car.seller?.firstName?.[0]}{car.seller?.lastName?.[0]}
              </div>
              <div>
                <div className="seller-name">{car.seller?.firstName} {car.seller?.lastName}</div>
                <div className="seller-tag">Verified Seller</div>
              </div>
            </div>
            {contactOpen ? (
              <div className="seller-contact-details">
                <div className="contact-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.09 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16h1a2 2 0 0 1-.08.92z"/></svg>
                  <a href={`tel:${car.contactPhone}`}>{car.contactPhone}</a>
                </div>
                <div className="contact-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <a href={`mailto:${car.contactEmail}`}>{car.contactEmail}</a>
                </div>
              </div>
            ) : (
              <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center' }} onClick={() => setContactOpen(true)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.09 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16h1a2 2 0 0 1-.08.92z"/></svg>
                Show Contact Details
              </button>
            )}
            <div className="detail-views">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              {car.views} people viewed this listing
            </div>
          </div>

          <div className="detail-listed">Listed on {fmtDate(car.createdAt)}</div>
        </div>
      </div>

      {/* Full Specs + Description */}
      <div className="detail-bottom">
        <div className="detail-container" style={{ flexDirection:'column', gap:40 }}>
          {/* Specs Table */}
          <div className="spec-table-section">
            <h2 className="detail-section-title">
              <span className="section-label" style={{ marginBottom:0 }}>SPECIFICATIONS</span>
            </h2>
            <div className="spec-table">
              {specs.map(s => (
                <div key={s.label} className="spec-row">
                  <span className="spec-key">{s.label}</span>
                  <span className="spec-val">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Accident Info */}
          {car.hasAccident && (
            <div className="accident-section">
              <div className="accident-header">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Accident History Reported
              </div>
              <p>{car.accidentDetails || 'Seller has indicated this vehicle was involved in an accident. Contact the seller for details.'}</p>
            </div>
          )}

          {/* Description */}
          {car.description && (
            <div>
              <div className="section-label" style={{ marginBottom: 16 }}>DESCRIPTION</div>
              <p className="detail-desc">{car.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
