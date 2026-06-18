import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <nav className="navbar navbar-expand-lg py-3 shadow-sm" style={{ backgroundColor: darkMode ? '#0f172a' : '#fff' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="bi bi-house-heart-fill me-2" style={{ color: '#2563eb' }}></i> DreamHome
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            <li className="nav-item"><Link className="nav-link fw-medium" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link fw-medium" to="/properties">Properties</Link></li>
            <li className="nav-item"><Link className="nav-link fw-medium" to="/contact">Contact</Link></li>
            <li className="nav-item">
              <Link className="btn btn-outline-primary btn-sm px-4" to="/admin">
                <i className="bi bi-person-circle me-1"></i> Admin Login
              </Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-link theme-toggle" onClick={() => setDarkMode(!darkMode)}>
                <i className={darkMode ? 'bi bi-sun-fill' : 'bi bi-moon-fill'}></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}