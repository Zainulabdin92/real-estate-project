import { useNavigate } from 'react-router-dom';
import properties from '../data/properties';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties({ onSave, savedIds, listingType = 'sale' }) {
  const navigate = useNavigate();
  const featured = properties.filter(p => p.featured && p.listingType === listingType);

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="section-title">⭐ Featured Properties</h2>
            <p className="section-subtitle">Handpicked for you</p>
          </div>
          <button
            className="btn btn-outline-primary"
            onClick={() => navigate(`/properties?listingType=${listingType}`)}
          >
            View All <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
        <div className="row g-4">
          {featured.length > 0 ? (
            featured.map(p => (
              <div className="col-md-6 col-lg-3" key={p.id}>
                <PropertyCard property={p} onSave={onSave} saved={savedIds?.includes(p.id)} />
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-4">
              <p className="text-muted">
                No featured properties for {listingType === 'sale' ? 'sale' : 'rent'} at the moment.
              </p>
            </div>
          )}
        </div>
        <div className="text-center mt-4">
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/properties?listingType=${listingType}`)}
          >
            Show More Properties <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
      </div>
    </section>
  );
}