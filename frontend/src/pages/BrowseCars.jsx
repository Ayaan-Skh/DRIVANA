import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import CarCard from '../components/CarCard';
import './BrowseCars.css';

const BRANDS = ['All','Maruti Suzuki','Hyundai','Tata','Honda','Toyota','Ford','Volkswagen','BMW','Mercedes-Benz','Audi','Kia','MG','Mahindra','Skoda','Jeep','Other'];
const FUEL_TYPES = ['All','Petrol','Diesel','Electric','Hybrid','CNG'];
const TRANSMISSIONS = ['All','Manual','Automatic','CVT','DCT'];
const BODY_TYPES = ['All','Sedan','SUV','Hatchback','Coupe','Convertible','MUV','Pickup','Van'];
const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'year_desc', label: 'Newest Year' },
];

const BrowseCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [filters, setFilters] = useState({
    brand: '', fuelType: '', transmission: '', bodyType: '',
    minPrice: '', maxPrice: '', city: '', sort: 'createdAt'
  });
  const [applied, setApplied] = useState(filters);

  const fetchCars = useCallback(async (f) => {
    setLoading(true);
    try {
      const params = {};
      if (f.brand && f.brand !== 'All')        params.brand = f.brand;
      if (f.fuelType && f.fuelType !== 'All')  params.fuelType = f.fuelType;
      if (f.transmission && f.transmission !== 'All') params.transmission = f.transmission;
      if (f.bodyType && f.bodyType !== 'All')  params.bodyType = f.bodyType;
      if (f.minPrice)  params.minPrice = f.minPrice;
      if (f.maxPrice)  params.maxPrice = f.maxPrice;
      if (f.city)      params.city = f.city;
      if (f.sort !== 'createdAt') params.sort = f.sort;
      const { data } = await axios.get('/api/cars', { params });
      setCars(data);
    } catch { setCars([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchCars(applied); }, [applied, fetchCars]);

  const onChange = e => setFilters(p => ({ ...p, [e.target.name]: e.target.value }));
  const applyFilters = () => { setApplied({ ...filters }); setSidebarOpen(false); };
  const resetFilters = () => {
    const reset = { brand:'', fuelType:'', transmission:'', bodyType:'', minPrice:'', maxPrice:'', city:'', sort:'createdAt' };
    setFilters(reset);
    setApplied(reset);
  };

  const activeCount = Object.entries(applied).filter(([k,v]) => v && v !== 'createdAt' && v !== 'All').length;

  return (
    <div className="browse-page page-enter">
      {/* Header */}
      <div className="browse-header">
        <div className="browse-header-inner">
          <div>
            <div className="section-label" style={{ marginBottom: 8 }}>MARKETPLACE</div>
            <h1 className="browse-title">Browse Cars</h1>
          </div>
          <div className="browse-header-actions">
            <span className="browse-count">
              {loading ? '—' : cars.length} listing{cars.length !== 1 ? 's' : ''}
            </span>
            <select
              name="sort"
              value={filters.sort}
              onChange={e => { onChange(e); setApplied(p => ({ ...p, sort: e.target.value })); }}
              className="sort-select"
            >
              {SORT_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <button
              className={`btn btn-ghost btn-sm filter-toggle-btn ${activeCount > 0 ? 'has-filters' : ''}`}
              onClick={() => setSidebarOpen(v => !v)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/>
              </svg>
              Filters {activeCount > 0 && <span className="filter-badge">{activeCount}</span>}
            </button>
          </div>
        </div>
      </div>

      <div className="browse-body">
        {/* Sidebar */}
        <aside className={`filter-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="filter-header">
            <span className="filter-title">Filters</span>
            {activeCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={resetFilters}>Clear All</button>
            )}
          </div>

          <div className="filter-group">
            <label>Brand</label>
            <select name="brand" value={filters.brand} onChange={onChange}>
              <option value="">All Brands</option>
              {BRANDS.filter(b => b !== 'All').map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Fuel Type</label>
            <select name="fuelType" value={filters.fuelType} onChange={onChange}>
              <option value="">All</option>
              {FUEL_TYPES.filter(f => f !== 'All').map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Transmission</label>
            <select name="transmission" value={filters.transmission} onChange={onChange}>
              <option value="">All</option>
              {TRANSMISSIONS.filter(t => t !== 'All').map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Body Type</label>
            <select name="bodyType" value={filters.bodyType} onChange={onChange}>
              <option value="">All</option>
              {BODY_TYPES.filter(b => b !== 'All').map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>City</label>
            <input name="city" placeholder="e.g. Mumbai" value={filters.city} onChange={onChange} />
          </div>
          <div className="filter-group">
            <label>Price Range (₹)</label>
            <div className="price-range">
              <input name="minPrice" type="number" placeholder="Min" value={filters.minPrice} onChange={onChange} />
              <span>—</span>
              <input name="maxPrice" type="number" placeholder="Max" value={filters.maxPrice} onChange={onChange} />
            </div>
          </div>

          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={applyFilters}>
            Apply Filters
          </button>
        </aside>

        {/* Grid */}
        <main className="browse-main">
          {loading ? (
            <div className="browse-loading"><div className="spinner" /><p>Loading listings...</p></div>
          ) : cars.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <p>No cars found matching your filters.</p>
              <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={resetFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="browse-grid">
              {cars.map(car => <CarCard key={car._id} car={car} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BrowseCars;
