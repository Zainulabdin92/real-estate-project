const locations = [
  { name: 'Karachi', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop', count: '1,240 properties' },
  { name: 'Lahore', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop', count: '876 properties' },
  { name: 'Islamabad', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop', count: '512 properties' },
];

export default function PopularLocations() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Popular Locations</h2>
          <p className="text-muted">Explore top cities</p>
        </div>
        <div className="row g-4">
          {locations.map((loc, i) => (
            <div className="col-md-4" key={i}>
              <div className="location-card">
                <img src={loc.image} alt={loc.name} />
                <div className="overlay">
                  <div>
                    <h5 className="text-white fw-bold">{loc.name}</h5>
                    <small className="text-light">{loc.count}</small>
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