import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ListCar.css';

const BRANDS = ['Maruti Suzuki','Hyundai','Tata','Honda','Toyota','Ford','Volkswagen','BMW','Mercedes-Benz','Audi','Kia','MG','Mahindra','Skoda','Jeep','Renault','Nissan','Mitsubishi','Other'];
const FUEL_TYPES = ['Petrol','Diesel','Electric','Hybrid','CNG'];
const TRANSMISSIONS = ['Manual','Automatic','CVT','DCT'];
const BODY_TYPES = ['Sedan','SUV','Hatchback','Coupe','Convertible','MUV','Pickup','Van'];
const CONDITIONS = ['Excellent','Good','Fair','Poor'];
const COLORS = ['White','Black','Silver','Grey','Red','Blue','Green','Yellow','Brown','Orange','Gold','Maroon','Beige','Other'];

const Step = ({ num, title, active, done }) => (
  <div className={`step-indicator ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
    <div className="step-circle">
      {done
        ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
        : num
      }
    </div>
    <span>{title}</span>
  </div>
);

const ListCar = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [form, setForm] = useState({
    brand: '', model: '', variant: '', year: new Date().getFullYear(),
    price: '', mileage: '', fuelType: 'Petrol', transmission: 'Manual',
    color: 'White', bodyType: 'Sedan', condition: 'Good', owners: 1,
    hasAccident: false, accidentDetails: '',
    description: '',
    contactPhone: '', contactEmail: '', city: '',
  });

  const onChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImages = e => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 6) {
      setError('Maximum 6 images allowed');
      return;
    }
    setError('');
    setImages(p => [...p, ...files]);
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = ev => setPreviews(p => [...p, ev.target.result]);
      reader.readAsDataURL(f);
    });
  };

  const removeImage = idx => {
    setImages(p => p.filter((_, i) => i !== idx));
    setPreviews(p => p.filter((_, i) => i !== idx));
  };

  const nextStep = () => {
    setError('');
    if (step === 1) {
      if (!form.brand || !form.model || !form.variant || !form.year || !form.price || !form.mileage)
        return setError('Please fill all required fields in this step.');
      if (form.price <= 0) return setError('Price must be greater than 0');
    }
    if (step === 2 && images.length === 0) return setError('Please upload at least 1 image.');
    if (step === 3 && (!form.contactPhone || !form.contactEmail || !form.city))
      return setError('Please fill all contact details.');
    setStep(s => s + 1);
  };

  const submit = async () => {
    setError('');
    if (!form.contactPhone || !form.contactEmail || !form.city)
      return setError('Contact info is incomplete.');
    if (images.length === 0) return setError('At least 1 image is required.');

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      images.forEach(img => fd.append('images', img));

      await axios.post('/api/cars', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/dashboard', { state: { success: 'Car listed successfully!' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to list car. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="list-page page-enter">
      <div className="list-header">
        <div className="list-header-inner">
          <div>
            <div className="section-label">SELL YOUR CAR</div>
            <h1>List a Vehicle</h1>
          </div>
        </div>
      </div>

      <div className="list-container">
        {/* Steps */}
        <div className="steps-bar">
          <Step num="1" title="Car Details"    active={step === 1} done={step > 1} />
          <div className="step-line" />
          <Step num="2" title="Photos"         active={step === 2} done={step > 2} />
          <div className="step-line" />
          <Step num="3" title="Contact Info"   active={step === 3} done={step > 3} />
          <div className="step-line" />
          <Step num="4" title="Review & Post"  active={step === 4} done={false} />
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="list-step page-enter">
            <h2 className="step-title">Vehicle Information</h2>
            <div className="form-section">
              <div className="form-section-label">IDENTITY</div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Brand <span className="req">*</span></label>
                  <select name="brand" value={form.brand} onChange={onChange} required>
                    <option value="">Select Brand</option>
                    {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Model <span className="req">*</span></label>
                  <input name="model" placeholder="e.g. Swift, Creta, Nexon" value={form.model} onChange={onChange} required />
                </div>
                <div className="form-group">
                  <label>Variant <span className="req">*</span></label>
                  <input name="variant" placeholder="e.g. ZXi, SX, XZ+" value={form.variant} onChange={onChange} required />
                </div>
              </div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Year <span className="req">*</span></label>
                  <select name="year" value={form.year} onChange={onChange}>
                    {Array.from({ length: 25 }, (_, i) => currentYear - i).map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Asking Price (₹) <span className="req">*</span></label>
                  <input type="number" name="price" placeholder="e.g. 650000" value={form.price} onChange={onChange} min="1" required />
                </div>
                <div className="form-group">
                  <label>Mileage (km) <span className="req">*</span></label>
                  <input type="number" name="mileage" placeholder="e.g. 45000" value={form.mileage} onChange={onChange} min="0" required />
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-label">SPECIFICATIONS</div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Fuel Type</label>
                  <select name="fuelType" value={form.fuelType} onChange={onChange}>
                    {FUEL_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Transmission</label>
                  <select name="transmission" value={form.transmission} onChange={onChange}>
                    {TRANSMISSIONS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Body Type</label>
                  <select name="bodyType" value={form.bodyType} onChange={onChange}>
                    {BODY_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Color</label>
                  <select name="color" value={form.color} onChange={onChange}>
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Condition</label>
                  <select name="condition" value={form.condition} onChange={onChange}>
                    {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>No. of Previous Owners</label>
                  <select name="owners" value={form.owners} onChange={onChange}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}{n === 5 ? '+' : ''}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-label">ACCIDENT HISTORY</div>
              <label className="checkbox-label">
                <input type="checkbox" name="hasAccident" checked={form.hasAccident} onChange={onChange} />
                <span className="checkmark" />
                This vehicle has been involved in an accident
              </label>
              {form.hasAccident && (
                <div className="form-group" style={{ marginTop: 16 }}>
                  <label>Accident Details (Optional)</label>
                  <textarea
                    name="accidentDetails"
                    placeholder="Describe the accident, repairs done, affected parts..."
                    value={form.accidentDetails}
                    onChange={onChange}
                    rows={4}
                  />
                </div>
              )}
            </div>

            <div className="form-section">
              <div className="form-section-label">DESCRIPTION</div>
              <div className="form-group">
                <label>Additional Description (Optional)</label>
                <textarea
                  name="description"
                  placeholder="Mention any additional features, modifications, service history, reason for selling..."
                  value={form.description}
                  onChange={onChange}
                  rows={5}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 — Photos */}
        {step === 2 && (
          <div className="list-step page-enter">
            <h2 className="step-title">Upload Photos</h2>
            <p className="step-desc">Upload up to 6 high-quality images. First image will be the cover photo.</p>

            <div className="upload-zone" onClick={() => document.getElementById('img-upload').click()}>
              <input id="img-upload" type="file" accept="image/*" multiple onChange={handleImages} style={{ display:'none' }} />
              <div className="upload-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <div className="upload-text">Click to upload photos</div>
              <div className="upload-sub">JPG, PNG, WEBP • Max 8MB per image • {images.length}/6 uploaded</div>
            </div>

            {previews.length > 0 && (
              <div className="preview-grid">
                {previews.map((src, i) => (
                  <div key={i} className={`preview-item ${i === 0 ? 'cover' : ''}`}>
                    <img src={src} alt={`Preview ${i + 1}`} />
                    {i === 0 && <div className="cover-badge">COVER</div>}
                    <button className="preview-remove" onClick={() => removeImage(i)}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </div>
                ))}
                {images.length < 6 && (
                  <button className="add-more-img" onClick={() => document.getElementById('img-upload').click()}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add More
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 3 — Contact */}
        {step === 3 && (
          <div className="list-step page-enter">
            <h2 className="step-title">Contact Information</h2>
            <p className="step-desc">Buyers will use this information to reach you directly.</p>
            <div className="form-section">
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Phone Number <span className="req">*</span></label>
                  <input type="tel" name="contactPhone" placeholder="+91 98765 43210" value={form.contactPhone} onChange={onChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address <span className="req">*</span></label>
                  <input type="email" name="contactEmail" placeholder="you@example.com" value={form.contactEmail} onChange={onChange} required />
                </div>
                <div className="form-group">
                  <label>City <span className="req">*</span></label>
                  <input name="city" placeholder="e.g. Mumbai, Delhi, Bengaluru" value={form.city} onChange={onChange} required />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 — Review */}
        {step === 4 && (
          <div className="list-step page-enter">
            <h2 className="step-title">Review Your Listing</h2>
            <div className="review-card">
              <div className="review-section">
                <div className="form-section-label">VEHICLE DETAILS</div>
                <div className="review-grid">
                  <div className="review-item"><span>Brand</span><strong>{form.brand}</strong></div>
                  <div className="review-item"><span>Model</span><strong>{form.model}</strong></div>
                  <div className="review-item"><span>Variant</span><strong>{form.variant}</strong></div>
                  <div className="review-item"><span>Year</span><strong>{form.year}</strong></div>
                  <div className="review-item"><span>Price</span><strong>₹{Number(form.price).toLocaleString('en-IN')}</strong></div>
                  <div className="review-item"><span>Mileage</span><strong>{Number(form.mileage).toLocaleString('en-IN')} km</strong></div>
                  <div className="review-item"><span>Fuel</span><strong>{form.fuelType}</strong></div>
                  <div className="review-item"><span>Gearbox</span><strong>{form.transmission}</strong></div>
                  <div className="review-item"><span>Body</span><strong>{form.bodyType}</strong></div>
                  <div className="review-item"><span>Color</span><strong>{form.color}</strong></div>
                  <div className="review-item"><span>Condition</span><strong>{form.condition}</strong></div>
                  <div className="review-item"><span>Owners</span><strong>{form.owners}</strong></div>
                </div>
              </div>
              <div className="review-section">
                <div className="form-section-label">PHOTOS ({images.length})</div>
                <div className="review-imgs">
                  {previews.map((src, i) => (
                    <img key={i} src={src} alt={`img ${i}`} />
                  ))}
                </div>
              </div>
              <div className="review-section">
                <div className="form-section-label">ACCIDENT</div>
                <p>{form.hasAccident ? `Reported — ${form.accidentDetails || 'No details provided'}` : 'No accident history'}</p>
              </div>
              <div className="review-section">
                <div className="form-section-label">CONTACT</div>
                <p>{form.contactPhone} · {form.contactEmail} · {form.city}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="list-nav">
          {step > 1 && (
            <button className="btn btn-ghost" onClick={() => { setError(''); setStep(s => s - 1); }}>
              ← Back
            </button>
          )}
          <div style={{ flex: 1 }} />
          {step < 4 ? (
            <button className="btn btn-primary" onClick={nextStep}>
              Continue →
            </button>
          ) : (
            <button className="btn btn-primary" onClick={submit} disabled={loading}>
              {loading ? <><span className="btn-spinner" /> Publishing...</> : '🚀 Publish Listing'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListCar;
