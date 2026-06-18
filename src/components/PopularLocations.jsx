import { useNavigate } from 'react-router-dom';

const locations = [
  {
    name: 'Karachi',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    count: '1,240 properties'
  },
  {
    name: 'Lahore',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    count: '876 properties'
  },
  {
    name: 'Islamabad',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    count: '512 properties'
  },
];

export default function PopularLocations() {
  const navigate = useNavigate();

  const handleLocationClick = (city) => {
    navigate(`/properties?location=${city}`);
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Popular Locations</h2>
          <p className="section-subtitle">Explore top cities</p>
        </div>
        <div className="row g-4">
          {locations.map((loc, i) => (
            <div className="col-md-4" key={i} onClick={() => handleLocationClick(loc.name)} style={{ cursor: 'pointer' }}>
              <div className="location-card">
                <img src={loc.image} alt={loc.name} />
                <div className="overlay">
                  <div>
                    <h5>{loc.name}</h5>
                    <small>{loc.count}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}