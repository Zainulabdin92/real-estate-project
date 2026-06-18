import { useState, useEffect } from 'react';

const locations = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'DHA Karachi', 'Bahria Town Lahore', 'Clifton Karachi', 'Gulberg Islamabad'];

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (query.length > 1) {
      const filtered = locations.filter(l => l.toLowerCase().includes(query.toLowerCase()));
      setSuggestions(filtered.slice(0, 6));
      setShow(true);
    } else {
      setSuggestions([]);
      setShow(false);
    }
  }, [query]);

  const handleSelect = (loc) => {
    setQuery(loc);
    setShow(false);
    onSearch?.(loc);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(query);
    setShow(false);
  };

  return (
    <form onSubmit={handleSubmit} className="position-relative">
      <div className="d-flex">
        <input
          type="text"
          className="form-control"
          placeholder="Search Location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && setShow(true)}
          onBlur={() => setTimeout(() => setShow(false), 200)}
        />
        <button type="submit" className="btn btn-primary ms-2"><i className="bi bi-search"></i></button>
      </div>
      {show && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((s, i) => (
            <li key={i} onMouseDown={() => handleSelect(s)}>
              <i className="bi bi-geo-alt"></i> {s}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}