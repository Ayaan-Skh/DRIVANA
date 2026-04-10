import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './SellerDashboard.css';

const SellerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(location.state?.success || '');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(null);

  useEffect(() => {
    fetchMyCars();
  }, []);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => setSuccess(''), 4000);
      return () => clearTimeout(t);
    }
  }, [success]);

  const fetchMyCars = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/cars/seller/my');
      setCars(data);
    } catch {}
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await axios.delete(`/api/cars/${deleteId}`);
      setCars(p => p.filter(c => c._id !== deleteId));
      setDeleteId(null);
      setSuccess('Listing removed successfully.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete listing');
    } finally {
      setDeleting(false);
    }
  };

  const handleToggle = async (id) => {
    setToggling(id);
    try {
      const { data } = await axios.patch(`/api/cars/${id}/toggle`);
      setCars(p => p.map(c => c._id === id ? { ...c, isActive: data.isActive } : c));
    } catch {}
    finally { setToggling(null); }
  };

  const activeCars   = cars.filter(c => c.isActive);
  const inactiveCars = cars.filter(c => !c.isActive);
  const totalViews   = cars.reduce((sum, c) => sum + (c.views || 0), 0);

  const fmtPrice = p => `₹${Number(p).toLocaleString('en-IN')}`;

  return (
    <div className="dashboard-page page-enter">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-header-inner">
          <div>
            <div className="section-label">SELLER DASHBOARD</div>
            <h1>Welcome, {user?.firstName}</h1>
          </div>
          <Link to="/list-car" className="btn btn-primary">+ List New Car</Link>
        </div>
      </div>

      <div className="dashboard-container">
        {success && <div className="alert alert-success">{success}</div>}

        {/* Stats */}
        <div className="dash-stats">
          <div className="dash-stat">
            <div className="dash-stat-num">{cars.length}</div>
            <div className="dash-stat-label">Total Listings</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num" style={{ color: 'var(--success)' }}>{activeCars.length}</div>
            <div className="dash-stat-label">Active</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num" style={{ color: 'var(--muted)' }}>{inactiveCars.length}</div>
            <div className="dash-stat-label">Paused</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num" style={{ color: 'var(--accent)' }}>{totalViews}</div>
            <div className="dash-stat-label">Total Views</div>
          </div>
        </div>

        {/* Listings */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px' }}><div className="spinner" /></div>
        ) : cars.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🚗</div>
            <p>You haven't listed any cars yet.</p>
            <Link to="/list-car" className="btn btn-primary" style={{ marginTop: 16 }}>List Your First Car</Link>
          </div>
        ) : (
          <div className="listings-table">
            <div className="table-header">
              <div className="section-label" style={{ marginBottom: 0 }}>MY LISTINGS</div>
              <span className="browse-count">{cars.length} total</span>
            </div>
            <div className="listing-rows">
              {cars.map(car => (
                <div key={car._id} className={`listing-row ${!car.isActive ? 'inactive' : ''}`}>
                  <div className="listing-img">
                    {car.images?.[0]
                      ? <img src={car.images[0]} alt={car.model} />
                      : <div className="listing-no-img">N/A</div>
                    }
                  </div>
                  <div className="listing-info">
                    <div className="listing-brand">{car.brand}</div>
                    <div className="listing-name">{car.model} {car.variant}</div>
                    <div className="listing-meta">
                      <span>{car.year}</span>
                      <span>·</span>
                      <span>{Number(car.mileage).toLocaleString('en-IN')} km</span>
                      <span>·</span>
                      <span>{car.fuelType}</span>
                      <span>·</span>
                      <span>{car.city}</span>
                    </div>
                  </div>
                  <div className="listing-price">{fmtPrice(car.price)}</div>
                  <div className="listing-stats">
                    <div>
                      <div className="ls-num">{car.views}</div>
                      <div className="ls-lbl">Views</div>
                    </div>
                  </div>
                  <div className="listing-status">
                    <span className={`badge badge-${car.isActive ? 'success' : 'warn'}`}>
                      {car.isActive ? 'Active' : 'Paused'}
                    </span>
                    {car.hasAccident && <span className="badge badge-danger">Accident</span>}
                  </div>
                  <div className="listing-actions">
                    <Link to={`/car/${car._id}`} className="btn btn-ghost btn-sm">View</Link>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleToggle(car._id)}
                      disabled={toggling === car._id}
                    >
                      {toggling === car._id ? '...' : car.isActive ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => setDeleteId(car._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </div>
            <h3>Remove Listing?</h3>
            <p>This action is permanent. The listing and all its photos will be deleted.</p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Removing...' : 'Yes, Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
