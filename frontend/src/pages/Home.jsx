import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CarCard from '../components/CarCard';
import './Home.css';

const STATS = [
  { num: '10,000+', label: 'Verified Listings' },
  { num: '50,000+', label: 'Happy Buyers' },
  { num: '98%', label: 'Verified Sellers' },
  { num: '24/7', label: 'Support' },
];

const FEATURES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Verified Sellers',
    desc: 'Every seller on CARVIX goes through our rigorous verification process.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Full Car History',
    desc: 'Sellers provide detailed accident history and ownership records.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Real-time Listings',
    desc: 'Cars are listed and removed in real-time once deals are closed.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.09 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16h1a2 2 0 0 1-.08.92z" />
      </svg>
    ),
    title: 'Direct Contact',
    desc: 'Buyers connect directly with sellers — no middlemen, no hidden fees.',
  },
];

import myImage from "./porshe.png"

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    axios.get('/api/cars?sort=price_desc')
      .then(r => setFeatured(r.data.slice(0, 6)))
      .catch(() => { })
      .finally(() => setLoadingFeatured(false));
  }, []);

  return (
    <div className="home page-enter">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-content">
          <div>


            <div className="hero-label">ALL-IN-ONE AUTO HUB</div>
            <h1 className="hero-title">
              DRIVE<br /><span>EASY</span>
            </h1>
            <p className="hero-sub">
              Buy, sell, and discover pre-owned vehicles with full transparency.<br />
              No middlemen. No hidden fees. Just cars and people.
            </p>
            <div className="hero-cta">
              <Link to="/browse" className="btn btn-primary">Browse All Cars</Link>
              <Link to="/register?role=seller" className="btn btn-outline">Sell Your Car</Link>
            </div>
          </div>
          <div >
            <img className='car-image' src={myImage} alt="Static logo" />
          </div>
        </div>

        {/* <div className="hero-stats">
          {STATS.map(s => (
            <div key={s.label} className="hero-stat">
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div> */}

        <div className="hero-scroll-indicator">
          <div className="scroll-line" />
          <span>SCROLL</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-section">
        <div className="container">
          <div className="section-label">WHY CARVIX</div>
          <h2 className="section-title">Built for Trust.<br />Designed for Speed.</h2>
          <div className="features-grid">
            {FEATURES.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CARS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-label">FEATURED</div>
              <h2 className="section-title">Latest Listings</h2>
            </div>
            <Link to="/browse" className="btn btn-outline">View All →</Link>
          </div>
          {loadingFeatured ? (
            <div style={{ textAlign: 'center', padding: '60px' }}><div className="spinner" /></div>
          ) : featured.length > 0 ? (
            <div className="cars-grid">
              {featured.map(car => <CarCard key={car._id} car={car} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🚗</div>
              <p>No listings yet. Be the first to list a car!</p>
              <Link to="/register" className="btn btn-primary" style={{ marginTop: 16 }}>Start Selling</Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-inner">
            <div>
              <div className="section-label">SELLERS</div>
              <h2>Ready to sell your car?</h2>
              <p>List your car in minutes. Reach thousands of genuine buyers.</p>
            </div>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary">Create Seller Account</Link>
              <Link to="/login" className="btn btn-ghost">Already a Seller? Login →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="navbar-logo" style={{ fontSize: 20, letterSpacing: 4, fontFamily: 'var(--font-head)', fontWeight: 900 }}>
                <span style={{ color: 'var(--accent)' }}>C</span>ARVIX
              </div>
              <p>India's futuristic auto marketplace for buying and selling pre-owned vehicles.</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Platform</h4>
                <Link to="/browse">Browse Cars</Link>
                <Link to="/register">Sell a Car</Link>
                <Link to="/login">Login</Link>
              </div>
              <div className="footer-col">
                <h4>Contact</h4>
                <a href="mailto:hello@carvix.in">hello@carvix.in</a>
                <a href="tel:+911800000000">1800-000-0000</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2024 CARVIX. All rights reserved.</span>
            <span className="footer-tag">DRIVE EASY</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
