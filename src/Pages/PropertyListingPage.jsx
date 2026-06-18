import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import properties from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import FilterSection from '../components/FilterSection';
import SearchBar from '../components/SearchBar';

export default function PropertyListingPage({ savedIds, onSave }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get('type') || '';

  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    type: initialType,
    bedrooms: '',
    sort: 'latest'
  });
  const [filtered, setFiltered] = useState(properties);

  const applyFilters = () => {
    let result = [...properties];
    if (filters.location) result = result.filter(p => p.city === filters.location);
    if (filters.type) result = result.filter(p => p.type === filters.type);
    if (filters.bedrooms) result = result.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
    if (filters.minPrice) {
      const val = parseFloat(filters.minPrice);
      result = result.filter(p => parseFloat(p.price.replace(/[^0-9.]/g, '')) >= val);
    }
    if (filters.sort === 'price-low') result.sort((a,b) => parseFloat(a.price.replace(/[^0-9.]/g,'')) - parseFloat(b.price.replace(/[^0-9.]/g,'')));
    else if (filters.sort === 'price-high') result.sort((a,b) => parseFloat(b.price.replace(/[^0-9.]/g,'')) - parseFloat(a.price.replace(/[^0-9.]/g,'')));
    setFiltered(result);
  };

  useEffect(() => {
    applyFilters();
  }, [filters]);

  // Sync URL with the type filter
  useEffect(() => {
    if (filters.type) {
      setSearchParams({ type: filters.type });
    } else {
      setSearchParams({});
    }
  }, [filters.type, setSearchParams]);

  const handleSearch = (q) => {
    if (q) setFilters(prev => ({ ...prev, location: q }));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Properties</h2>
          <p className="text-muted">{filtered.length} properties found</p>
        </div>
        <div style={{ minWidth: '200px' }}>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>
      <FilterSection filters={filters} setFilters={setFilters} onFilter={applyFilters} />
      <hr />
      <div className="row g-4 mt-2">
        {filtered.map(p => (
          <div className="col-md-6 col-lg-4" key={p.id}>
            <PropertyCard property={p} onSave={onSave} saved={savedIds?.includes(p.id)} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-12 text-center py-5">
            <i className="bi bi-search display-1 text-muted"></i>
            <h4 className="mt-3">No properties found</h4>
            <p className="text-muted">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}