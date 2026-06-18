import { useNavigate } from 'react-router-dom';

const categories = [
  { icon: 'bi-house-door', label: 'Houses', type: 'House' },
  { icon: 'bi-building', label: 'Apartments', type: 'Apartment' },
  { icon: 'bi-grid', label: 'Plots', type: 'Plot' },
  { icon: 'bi-shop', label: 'Commercial', type: 'Commercial' },
];

export default function PropertyCategories() {
  const navigate = useNavigate();

  const handleCategoryClick = (type) => {
    navigate(`/properties?type=${type}`);
  };

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Property Categories</h2>
          <p className="text-muted">Explore properties by type</p>
        </div>
        <div className="row g-4">
          {categories.map((cat) => (
            <div
              className="col-6 col-md-3"
              key={cat.type}
              onClick={() => handleCategoryClick(cat.type)}
              style={{ cursor: 'pointer' }}
            >
              <div className="category-card">
                <div className="icon"><i className={cat.icon}></i></div>
                <h6 className="fw-bold mt-2">{cat.label}</h6>
                <small className="text-muted">
                  {cat.type === 'House' && 'Find your perfect home'}
                  {cat.type === 'Apartment' && 'Modern apartments in prime locations'}
                  {cat.type === 'Plot' && 'Residential and commercial plots'}
                  {cat.type === 'Commercial' && 'Shops, offices and commercial spaces'}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}