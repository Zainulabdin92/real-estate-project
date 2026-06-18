import { useState } from 'react';
import properties from '../data/properties';

export default function AdminDashboardPage() {
  const [inquiries] = useState([
    { id: 1, name: 'Ali Khan', property: '5 Marla House', contact: 'ali@email.com' },
    { id: 2, name: 'Sara Ahmed', property: '2 Bedroom Apartment', contact: 'sara@email.com' },
    { id: 3, name: 'Usman Malik', property: 'Commercial Plot', contact: 'usman@email.com' },
  ]);

  const stats = {
    total: properties.length,
    featured: properties.filter(p => p.featured).length,
    inquiries: inquiries.length,
    active: properties.filter(p => p.verified).length,
  };

  // Chart data (city & type)
  const cityData = properties.reduce((acc, p) => {
    acc[p.city] = (acc[p.city] || 0) + 1;
    return acc;
  }, {});
  const cityLabels = Object.keys(cityData);
  const cityValues = Object.values(cityData);
  const maxCity = Math.max(...cityValues);

  const typeData = properties.reduce((acc, p) => {
    acc[p.type] = (acc[p.type] || 0) + 1;
    return acc;
  }, {});
  const typeLabels = Object.keys(typeData);
  const typeValues = Object.values(typeData);
  const maxType = Math.max(...typeValues);

  // Pie chart style – we'll use simple bars, but you can replace with a library like Chart.js
  // For simplicity, we use horizontal bars with percentages
  const totalProps = properties.length;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold"><i className="bi bi-speedometer2 me-2"></i>Dashboard</h2>
          <p className="text-muted">Manage your real estate portfolio</p>
        </div>
        <button className="btn btn-primary"><i className="bi bi-plus-circle me-1"></i>Add Property</button>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3"><div className="admin-stat-card"><div className="number">{stats.total}</div><div className="label">Total Properties</div></div></div>
        <div className="col-md-3"><div className="admin-stat-card" style={{ borderLeftColor: '#f59e0b' }}><div className="number">{stats.featured}</div><div className="label">Featured Properties</div></div></div>
        <div className="col-md-3"><div className="admin-stat-card" style={{ borderLeftColor: '#10b981' }}><div className="number">{stats.inquiries}</div><div className="label">Total Inquiries</div></div></div>
        <div className="col-md-3"><div className="admin-stat-card" style={{ borderLeftColor: '#8b5cf6' }}><div className="number">{stats.active}</div><div className="label">Active Listings</div></div></div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3"><i className="bi bi-house me-2"></i>Manage Properties</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead><tr><th>Property</th><th>Location</th><th>Price</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
                <tbody>
                  {properties.slice(0, 5).map(p => (
                    <tr key={p.id}>
                      <td><div className="d-flex align-items-center"><img src={p.image} alt={p.title} style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover', marginRight: 10 }} />{p.title}</div></td>
                      <td>{p.location}</td>
                      <td>PKR {p.price}</td>
                      <td><span className={p.verified ? 'badge-verified' : 'badge bg-secondary'}>{p.verified ? 'Verified' : 'Pending'}</span></td>
                      <td className="text-end"><button className="btn btn-sm btn-outline-primary me-1"><i className="bi bi-pencil"></i></button><button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3"><i className="bi bi-chat-dots me-2"></i>Recent Inquiries</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead><tr><th>Name</th><th>Property</th><th>Contact</th></tr></thead>
                <tbody>
                  {inquiries.map(inq => (
                    <tr key={inq.id}><td>{inq.name}</td><td>{inq.property}</td><td>{inq.contact}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics – Pie charts via horizontal bars with percentages */}
      <div className="row g-4 mt-2">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">Property City</h5>
            {cityLabels.map((label, i) => {
              const pct = Math.round((cityValues[i] / totalProps) * 100);
              return (
                <div key={i} className="mb-2">
                  <div className="d-flex justify-content-between">
                    <span>{label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div className="progress-bar bg-primary" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">Listings by Type</h5>
            {typeLabels.map((label, i) => {
              const pct = Math.round((typeValues[i] / totalProps) * 100);
              return (
                <div key={i} className="mb-2">
                  <div className="d-flex justify-content-between">
                    <span>{label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div className="progress-bar bg-success" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}