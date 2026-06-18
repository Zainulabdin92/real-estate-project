import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PropertyListingPage from './pages/PropertyListingPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import ContactPage from './pages/ContactPage';
import AdminDashboardPage from './pages/AdminnDashboardPage.jsx';

function App() {
  const [savedIds, setSavedIds] = useState(() => {
    const stored = localStorage.getItem('savedProperties');
    return stored ? JSON.parse(stored) : [];
  });

  const handleSave = (id) => {
    setSavedIds(prev => {
      const newIds = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      localStorage.setItem('savedProperties', JSON.stringify(newIds));
      return newIds;
    });
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage onSave={handleSave} savedIds={savedIds} />} />
        <Route path="/properties" element={<PropertyListingPage onSave={handleSave} savedIds={savedIds} />} />
        <Route path="/property/:id" element={<PropertyDetailsPage onSave={handleSave} savedIds={savedIds} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;