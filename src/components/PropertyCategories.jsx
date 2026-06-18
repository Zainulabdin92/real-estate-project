import { useNavigate } from 'react-router-dom';

const categories = [
  { icon: 'bi-house-door', label: 'Houses', type: 'House', desc: 'Find your perfect house for your family' },
  { icon: 'bi-building', label: 'Apartments', type: 'Apartment', desc: 'Modern apartments in prime locations' },
  { icon: 'bi-grid', label: 'Plots', type: 'Plot', desc: 'Residential and commercial plots' },
  { icon: 'bi-shop', label: 'Commercial', type: 'Commercial', desc: 'Shops, offices and commercial spaces' },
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
          <h2 className="section-title">Property Categories</h2>
          <p className="section-subtitle">Explore properties by type</p>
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
                <h6>{cat.label}</h6>
                <small>{cat.desc}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}