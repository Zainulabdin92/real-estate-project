export default function FilterSection({ filters, setFilters, onFilter }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter?.();
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3 align-items-end">
      <div className="col-md-3">
        <label className="form-label fw-semibold">Location</label>
        <select className="form-select" name="location" value={filters.location} onChange={handleChange}>
          <option value="">All Locations</option>
          <option value="Karachi">Karachi</option>
          <option value="Lahore">Lahore</option>
          <option value="Islamabad">Islamabad</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Price Range</label>
        <select className="form-select" name="minPrice" value={filters.minPrice} onChange={handleChange}>
          <option value="">PKR 0</option>
          <option value="50 Lakh">50 Lakh</option>
          <option value="1 Crore">1 Crore</option>
          <option value="2 Crore">2 Crore</option>
          <option value="5 Crore">5 Crore</option>
          <option value="50 Crore">50 Crore+</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Property Type</label>
        <select className="form-select" name="type" value={filters.type} onChange={handleChange}>
          <option value="">All</option>
          <option value="House">Houses</option>
          <option value="Apartment">Apartments</option>
          <option value="Plot">Plots</option>
          <option value="Commercial">Commercial</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Bedrooms</label>
        <select className="form-select" name="bedrooms" value={filters.bedrooms} onChange={handleChange}>
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Sort By</label>
        <select className="form-select" name="sort" value={filters.sort} onChange={handleChange}>
          <option value="latest">Latest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
      <div className="col-md-1">
        <button type="submit" className="btn btn-primary w-100"><i className="bi bi-funnel"></i></button>
      </div>
    </form>
  );
}