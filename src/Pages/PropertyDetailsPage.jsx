import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import properties from '../data/properties';
import PropertyCard from '../components/PropertyCard';

export default function PropertyDetailsPage({ savedIds, onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find(p => p.id === parseInt(id));
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    if (property?.images?.length) setMainImage(property.images[0]);
  }, [property]);

  if (!property) {
    return (
      <div className="container py-5 text-center">
        <h3>Property not found</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/properties')}>Back to listings</button>
      </div>
    );
  }

  const similar = properties.filter(p => p.id !== property.id && (p.type === property.type || p.city === property.city)).slice(0, 4);
  const saved = savedIds?.includes(property.id);

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#" onClick={() => navigate('/')}>Home</a></li>
          <li className="breadcrumb-item"><a href="#" onClick={() => navigate('/properties')}>Properties</a></li>
          <li className="breadcrumb-item active">{property.title}</li>
        </ol>
      </nav>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="gallery-main">
            <img src={mainImage || property.image} alt={property.title} />
          </div>
          {property.images?.length > 1 && (
            <div className="gallery-thumb d-flex gap-2 mt-2">
              {property.images.map((img, i) => (
                <img key={i} src={img} alt="thumb" className={`${mainImage === img ? 'active' : ''}`} onClick={() => setMainImage(img)} />
              ))}
            </div>
          )}
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm p-4">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                {property.featured && <span className="badge-featured me-1">⭐ Featured</span>}
                {property.verified && <span className="badge-verified">✔ Verified</span>}
              </div>
              <button className="btn btn-light rounded-circle p-0" style={{ width: '38px', height: '38px' }} onClick={() => onSave(property.id)}>
                <i className={saved ? 'bi bi-heart-fill text-danger' : 'bi bi-heart'}></i>
              </button>
            </div>
            <h2 className="fs-2 fw-bold mt-2">PKR {property.price}</h2>
            <p className="text-muted"><i className="bi bi-geo-alt me-1"></i>{property.location}</p>
            <hr />
            <div className="row g-3">
              <div className="col-6"><small className="text-muted d-block">Bedrooms</small><strong>{property.bedrooms}</strong></div>
              <div className="col-6"><small className="text-muted d-block">Bathrooms</small><strong>{property.bathrooms}</strong></div>
              <div className="col-6"><small className="text-muted d-block">Area</small><strong>{property.area}</strong></div>
              <div className="col-6"><small className="text-muted d-block">Type</small><strong>{property.type}</strong></div>
            </div>
            <hr />
            <h6>Description</h6>
            <p className="text-muted">{property.description}</p>
            <h6 className="mt-3">Amenities</h6>
            <div className="d-flex flex-wrap gap-2">
              {property.amenities.map((a, i) => (
                <span key={i} className="badge bg-light text-dark border px-3 py-2"><i className="bi bi-check-circle-fill text-primary me-1"></i>{a}</span>
              ))}
            </div>
            <button className="btn btn-primary w-100 mt-4" onClick={() => navigate('/contact')}>
              <i className="bi bi-chat-dots me-1"></i> Contact Agent
            </button>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12">
          <h4 className="fw-bold mb-3">Location</h4>
          <div style={{ borderRadius: '16px', overflow: 'hidden', height: '280px', background: '#e2e8f0' }}>
            <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28960.21584797461!2d67.0221563!3d24.8609664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e066f0c9b6b%3A0x2e0db6b9e6b7b5b!2sDHA%20Karachi!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mt-5">
          <h4 className="fw-bold mb-3">Similar Properties</h4>
          <div className="row g-4">
            {similar.map(p => (
              <div className="col-md-3" key={p.id}>
                <PropertyCard property={p} onSave={onSave} saved={savedIds?.includes(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}