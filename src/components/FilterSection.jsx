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
      <div className="col-md-2">
        <label className="form-label fw-semibold">Listing Type</label>
        <select className="form-select" name="listingType" value={filters.listingType} onChange={handleChange}>
          <option value="">All</option>
          <option value="sale">For Sale</option>
          <option value="rent">For Rent</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Location</label>
        <select className="form-select" name="location" value={filters.location} onChange={handleChange}>
          <option value="">All Locations</option>
          <option value="Karachi">Karachi</option>
          <option value="Lahore">Lahore</option>
          <option value="Islamabad">Islamabad</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Min Price</label>
        <select className="form-select" name="minPrice" value={filters.minPrice} onChange={handleChange}>
          <option value="">Min</option>
          <option value="50 Lakh">50 Lakh</option>
          <option value="1 Crore">1 Crore</option>
          <option value="2 Crore">2 Crore</option>
          <option value="5 Crore">5 Crore</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Max Price</label>
        <select className="form-select" name="maxPrice" value={filters.maxPrice} onChange={handleChange}>
          <option value="">Max</option>
          <option value="1 Crore">1 Crore</option>
          <option value="2 Crore">2 Crore</option>
          <option value="5 Crore">5 Crore</option>
          <option value="10 Crore">10 Crore+</option>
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
        <button type="submit" className="btn btn-primary w-100"><i className="bi bi-funnel"></i> Filter</button>
      </div>
    </form>
  );
}