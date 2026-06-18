const items = [
  { icon: 'bi-patch-check', label: 'Verified Listings', desc: 'All properties are verified for your peace of mind.' },
  { icon: 'bi-people', label: 'Trusted Agents', desc: 'Work with experienced and trusted real estate agents.' },
  { icon: 'bi-search', label: 'Easy Property Search', desc: 'Find the perfect property quickly and easily.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Us</h2>
          <p className="text-muted">We make real estate simple</p>
        </div>
        <div className="row g-4">
          {items.map((item, i) => (
            <div className="col-md-4" key={i}>
              <div className="why-card">
                <div className="icon"><i className={item.icon}></i></div>
                <h6 className="fw-bold mt-2">{item.label}</h6>
                <p className="text-muted small mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}