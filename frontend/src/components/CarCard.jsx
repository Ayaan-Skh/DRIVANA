import React from 'react';
import { Link } from 'react-router-dom';
import './CarCard.css';

const CarCard = ({ car }) => {
  const img = car.images?.[0]
    ? car.images[0]
    : null;

  const fmtPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;
  const fmtKm = (k) => `${Number(k).toLocaleString('en-IN')} km`;

  return (
    <Link to={`/car/${car._id}`} className="car-card">
      <div className="car-card-img">
        {img
          ? <img src={img} alt={`${car.brand} ${car.model}`} loading="lazy" />
          : <div className="car-card-no-img">NO IMAGE</div>
        }
        <div className="car-card-overlay" />
        <div className="car-card-badges">
          <span className={`badge badge-${car.condition === 'Excellent' ? 'success' : car.condition === 'Good' ? 'accent' : 'warn'}`}>
            {car.condition}
          </span>
          {car.hasAccident && <span className="badge badge-danger">Accident</span>}
        </div>
        <div className="car-card-fuel">{car.fuelType}</div>
      </div>

      <div className="car-card-body">
        <div className="car-card-brand">{car.brand}</div>
        <div className="car-card-name">{car.model} <span>{car.variant}</span></div>
        <div className="car-card-year">{car.year}</div>

        <div className="car-card-price">{fmtPrice(car.price)}</div>

        <div className="car-card-specs">
          <div className="spec-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            {fmtKm(car.mileage)}
          </div>
          <div className="spec-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            {car.transmission}
          </div>
          <div className="spec-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
            {car.city}
          </div>
        </div>

        <div className="car-card-footer">
          <span className="car-card-views">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            {car.views} views
          </span>
          <span className="car-card-owners">{car.owners} owner{car.owners > 1 ? 's' : ''}</span>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
