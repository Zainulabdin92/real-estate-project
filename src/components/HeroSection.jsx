import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection({ activeTab: externalActiveTab, onTabChange }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Local fallback state – if parent doesn't update, we keep our own
  const [localTab, setLocalTab] = useState(externalActiveTab || 'sale');

  // Sync local tab with external prop when it changes
  useEffect(() => {
    if (externalActiveTab && externalActiveTab !== localTab) {
      setLocalTab(externalActiveTab);
    }
  }, [externalActiveTab]);

  // Use localTab if external is not provided or not updating
  const activeTab = externalActiveTab || localTab;

  const handleTabChange = (tab) => {
    console.log('🔘 Button clicked:', tab);
    setLocalTab(tab); // always update local
    if (onTabChange) {
      onTabChange(tab); // also call parent if provided
    } else {
      console.warn('⚠️ onTabChange prop is missing!');
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (propertyType) params.append('type', propertyType);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    if (activeTab) params.append('listingType', activeTab);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.65)',
        borderRadius: '0 0 40px 40px',
      }}></div>
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="hero-title text-white">
              Find Your <span style={{ color: '#60a5fa' }}>Dream Property</span>
            </h1>
            <p className="text-light-50 mt-3" style={{ color: '#cbd5e1' }}>
              Discover the best properties to buy or rent in prime locations.
            </p>

            {/* Custom Toggle Switch */}
            <div className="toggle-container mt-4">
              <div
                className="toggle-bg"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: '40px',
                  padding: '4px',
                  backdropFilter: 'blur(4px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                }}
              >
                {/* Sliding indicator – pointerEvents: 'none' allows clicks */}
                <div
                  className="toggle-slider"
                  style={{
                    position: 'absolute',
                    top: '4px',
                    left: activeTab === 'sale' ? '4px' : 'calc(50% + 4px)',
                    width: 'calc(50% - 8px)',
                    height: 'calc(100% - 8px)',
                    background: '#2563eb',
                    borderRadius: '40px',
                    transition: 'left 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    boxShadow: '0 4px 15px rgba(37, 99, 235, 0.4)',
                    zIndex: 0,
                    pointerEvents: 'none',
                  }}
                ></div>

                {/* Sale button */}
                <button
                  className={`toggle-btn ${activeTab === 'sale' ? 'active' : ''}`}
                  onClick={() => handleTabChange('sale')}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    background: 'transparent',
                    border: 'none',
                    padding: '10px 36px',
                    borderRadius: '40px',
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: activeTab === 'sale' ? '#fff' : '#94a3b8',
                    transition: 'color 0.3s',
                    cursor: 'pointer',
                  }}
                >
                  Sale
                </button>

                {/* Rent button */}
                <button
                  className={`toggle-btn ${activeTab === 'rent' ? 'active' : ''}`}
                  onClick={() => handleTabChange('rent')}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    background: 'transparent',
                    border: 'none',
                    padding: '10px 36px',
                    borderRadius: '40px',
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: activeTab === 'rent' ? '#fff' : '#94a3b8',
                    transition: 'color 0.3s',
                    cursor: 'pointer',
                  }}
                >
                  Rent
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="search-bar-wrap bg-white p-4 rounded-4 shadow-lg mt-4">
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label fw-semibold small">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold small">Property Type</label>
                  <select
                    className="form-select"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Plot">Plot</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">Min Price</label>
                  <select
                    className="form-select"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  >
                    <option value="">Min</option>
                    <option value="50 Lakh">50 Lakh</option>
                    <option value="1 Crore">1 Crore</option>
                    <option value="2 Crore">2 Crore</option>
                    <option value="5 Crore">5 Crore</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">Max Price</label>
                  <select
                    className="form-select"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  >
                    <option value="">Max</option>
                    <option value="1 Crore">1 Crore</option>
                    <option value="2 Crore">2 Crore</option>
                    <option value="5 Crore">5 Crore</option>
                    <option value="10 Crore">10 Crore+</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-primary w-100" onClick={handleSearch}>
                    <i className="bi bi-search me-1"></i> Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}