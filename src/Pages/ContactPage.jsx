import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', propertyId: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4">
            <h3 className="fw-bold">Get in Touch</h3>
            <p className="text-muted">We'd love to hear from you. Reach out for any inquiries.</p>
            <div className="mt-4">
              <div className="d-flex align-items-start mb-3">
                <i className="bi bi-geo-alt fs-4 text-primary me-3"></i>
                <div><strong>Office Address</strong><p className="text-muted mb-0">DHA Plaza 6, Lahore, Pakistan</p></div>
              </div>
              <div className="d-flex align-items-start mb-3">
                <i className="bi bi-telephone fs-4 text-primary me-3"></i>
                <div><strong>Phone</strong><p className="text-muted mb-0">+92 300 1234567</p></div>
              </div>
              <div className="d-flex align-items-start">
                <i className="bi bi-envelope fs-4 text-primary me-3"></i>
                <div><strong>Email</strong><p className="text-muted mb-0">info@dreamhome.pk</p></div>
              </div>
            </div>
          </div>
          <div className="mt-4" style={{ borderRadius: '16px', overflow: 'hidden', height: '220px', background: '#e2e8f0' }}>
            <iframe title="contact-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28960.21584797461!2d67.0221563!3d24.8609664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e066f0c9b6b%3A0x2e0db6b9e6b7b5b!2sDHA%20Karachi!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4">
            <h4 className="fw-bold mb-3">Send Us a Message</h4>
            {submitted && <div className="alert alert-success">Thank you! We will get back to you soon.</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Property ID (optional)</label>
                  <input type="text" className="form-control" name="propertyId" value={form.propertyId} onChange={handleChange} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea className="form-control" rows="4" name="message" value={form.message} onChange={handleChange} required></textarea>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100"><i className="bi bi-send me-1"></i> Submit</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}