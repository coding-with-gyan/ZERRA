import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, ShieldCheck, Search, User, Phone, Mail, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Navbar.css';

const Navbar = () => {
  const { cart, searchQuery, setSearchQuery } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cityInput, setCityInput] = useState('');

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen && location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleCitySearch = () => {
    const city = cityInput.trim().toLowerCase();
    const availableCities = ['varanasi', 'ddu', 'deen dayal upadhyay nagar', 'ddu - deen dayal upadhyay nagar', 'ddu-deen dayal upadhyay nagar'];
    
    if (city === '') {
      alert('Please enter a city name to search.');
      return;
    }

    if (availableCities.includes(city)) {
      alert(`Welcome! ZERRA is available for delivery in ${cityInput}.`);
    } else {
      alert(`Sorry, we are not available currently in ${cityInput}.`);
    }
  };

  return (
    <header className="site-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-container">
          <div className="top-bar-left">
            <input 
              type="text" 
              className="city-select" 
              placeholder="Search City..." 
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCitySearch()}
            />
            <button className="btn-go" onClick={handleCitySearch}>GO</button>
          </div>
          <div className="top-bar-right">
            <div className="contact-item">
              <Phone size={14} /> <span>1800 121 1007</span>
            </div>
            <div className="contact-item">
              <Mail size={14} /> <span>wecare@zerra.co.in</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <Link to="/" className="nav-logo">
            <div className="logo-container">
              <span className="logo-title">ZERRA</span>
              <span className="logo-subtitle">The Eyes of Truth...</span>
            </div>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/" className="nav-link">About Us</Link>
            <a href="#shop" className="nav-link">Shop Products</a>
            <Link to="/" className="nav-link">Brands</Link>
            <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>Admin Panel</Link>
          </div>

          <div className="nav-icons">
            <div className={`search-container ${isSearchOpen ? 'open' : ''}`}>
              {isSearchOpen && (
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              )}
              <button className="icon-btn" onClick={handleSearchToggle}>
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
            </div>
            <button className="icon-btn"><User size={20} /></button>
            <Link to="/cart" className="icon-btn cart-icon-btn">
              <ShoppingCart size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
          </div>
        </div>
      </nav>

      {/* Ticker */}
      <div className="ticker-wrapper">
        <div className="ticker">
          UPDATE: Welcome to ZERRA. Explore our new range of Purified Minerals Water with RO, UV, and Mineral Additives! Order now and get free delivery on bulk purchases.
        </div>
      </div>
    </header>
  );
};

export default Navbar;
