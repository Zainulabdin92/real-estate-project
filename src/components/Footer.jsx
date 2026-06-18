export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5><i className="bi bi-building me-2" style={{ color: '#2563eb' }}></i> DreamHome</h5>
            <p>Find Your Dream Property</p>
            <div className="social">
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-twitter-x"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-youtube"></i></a>
            </div>
          </div>
          <div className="col-lg-2">
            <h5>Quick Links</h5>
            <a href="#">Home</a>
            <a href="#">Properties</a>
            <a href="#">About Us</a>
            <a href="#">Contact Us</a>
            <a href="#">Privacy Policy</a>
          </div>
          <div className="col-lg-3">
            <h5>Contact Information</h5>
            <p><i className="bi bi-telephone me-2"></i> +92 300 1234567</p>
            <p><i className="bi bi-envelope me-2"></i> info@dreamhome.pk</p>
            <p><i className="bi bi-geo-alt me-2"></i> DHA Plaza 6, Lahore, Pakistan</p>
          </div>
          <div className="col-lg-3">
            <h5>Newsletter</h5>
            <p>Subscribe to get the latest property updates and news.</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="border-secondary mt-4" />
        <p className="text-center text-secondary small mb-0">&copy; 2024 DreamHome. All Rights Reserved.</p>
      </div>
    </footer>
  );
}