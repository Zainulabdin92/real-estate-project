import SearchBar from './SearchBar';

export default function HeroSection({ onSearch }) {
  return (
    <section className="hero-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1 className="hero-title display-4 fw-bold text-white">
              Find Your <br /><span>Dream Property</span>
            </h1>
            <p className="text-light-50 mt-3">
              Discover the best properties to buy or rent in prime locations.
            </p>
            <ul className="nav nav-pills mt-4 hero-tabs">
              <li className="nav-item">
                <button className="nav-link active" data-bs-toggle="pill">Buy</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" data-bs-toggle="pill">Rent</button>
              </li>
            </ul>
            <div className="search-bar-wrap mt-3">
              <div className="row g-2">
                <div className="col-md-5"><SearchBar onSearch={onSearch} /></div>
                <div className="col-md-3">
                  <select className="form-select"><option>Property Type</option><option>Houses</option><option>Apartments</option><option>Plots</option><option>Commercial</option></select>
                </div>
                <div className="col-md-2">
                  <select className="form-select"><option>Max Price</option><option>50 Lakh</option><option>1 Crore</option><option>2 Crore</option><option>5 Crore</option></select>
                </div>
                <div className="col-md-2">
                  <button className="btn btn-primary w-100"><i className="bi bi-search me-1"></i>Search</button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 d-none d-lg-block">
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop" alt="Hero" className="img-fluid rounded-4 shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
