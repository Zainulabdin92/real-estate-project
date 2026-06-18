import { useNavigate, Link, BrowserRouter, Routes, Route } from 'react-router-dom';
export default function PropertyCard({ property, onSave, saved = false }) {
  const navigate = useNavigate();
  const handleSave = (e) => {
    e.stopPropagation();
    onSave?.(property.id);
  };

  return (
    <div className="property-card card h-100" onClick={() => navigate(`/property/${property.id}`)} role="button">
      <div className="position-relative">
        <img src={property.image} className="card-img-top" alt={property.title} style={{ height: '220px', objectFit: 'cover' }} />
        <div className="badge-wrap position-absolute top-0 start-0 m-2 d-flex gap-1">
          {property.featured && <span className="badge-featured">⭐ Featured</span>}
          {property.verified && <span className="badge-verified">✔ Verified</span>}
        </div>
        <button className="save-btn position-absolute top-0 end-0 m-2" onClick={handleSave}>
          <i className={saved ? 'bi bi-heart-fill text-danger' : 'bi bi-heart'}></i>
        </button>
      </div>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <span className="price fs-5">PKR {property.price}</span>
          <span className="badge bg-light text-dark rounded-pill px-3 py-1">{property.type}</span>
        </div>
        <h6 className="fw-bold mb-1">{property.title}</h6>
        <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>{property.location}</p>
        <div className="d-flex gap-3 small text-muted">
          <span><i className="bi bi-bed me-1"></i>{property.bedrooms} Beds</span>
          <span><i className="bi bi-bath me-1"></i>{property.bathrooms} Baths</span>
          <span><i className="bi bi-arrows-angle-expand me-1"></i>{property.area}</span>
        </div>
      </div>
    </div>
  );
}