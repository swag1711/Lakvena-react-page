import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useSearch } from '../../context/SearchContext';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerSearchInput, setHeaderSearchInput] = useState('');
  
  const location = useLocation();
  const { cartCount } = useCart();
  const { openSearch } = useSearch();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHeaderSearchSubmit = (e) => {
    e.preventDefault();
    if (headerSearchInput.trim()) {
      openSearch(headerSearchInput.trim());
      setHeaderSearchInput('');
    }
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      {/* Top Header Contact Bar */}
      <div className="py-2 bg-black text-white top-bar">
        <div className="container">
          <div className="row no-gutters d-flex align-items-center px-md-0">
            <div className="col-lg-12 d-block">
              <div className="row d-flex">
                <div className="col-md-5 pr-4 d-flex topper align-items-center">
                  <div className="icon mr-2 d-flex justify-content-center align-items-center">
                    <span className="icon-phone2 text-warning"></span>
                  </div>
                  <span className="text">
                    <a href="tel:+917995691819" className="text-white font-weight-bold">+91 79956 91819</a> (Support)
                  </span>
                </div>
                <div className="col-md-7 pr-4 d-flex topper align-items-center justify-content-end">
                  <span className="text text-warning font-weight-bold mr-3 d-none d-md-inline">
                    ✨ Worldwide Shipping & Live Video Shopping Available!
                  </span>
                  <a href="https://wa.me/917995691819?text=Hello%20Lakvena%20Collections,%20I%20have%20an%20inquiry." target="_blank" rel="noopener noreferrer" className="btn btn-success btn-sm text-white px-3 font-weight-bold rounded-pill" style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}>
                    <span className="icon-phone mr-1"></span> WhatsApp Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light ${isScrolled ? 'scrolled awake' : ''}`} id="ftco-navbar">
        <div className="container">
          <Link className="navbar-brand font-weight-bold text-uppercase d-flex align-items-center" to="/">
            <img src="/images/L-logo.png" alt="Lakvena Logo" style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', marginRight: '10px', border: '2px solid #FFD700' }} />
            <span style={{ color: '#FFD700', letterSpacing: '1px' }}>LAKVENA</span>
            <small style={{ fontSize: '10px', color: '#fff', textTransform: 'none', marginLeft: '6px', opacity: 0.8 }} className="d-none d-sm-inline">
              COLLECTIONS
            </small>
          </Link>

          {/* Amazon Style Search Bar (Desktop View) */}
          <div className="d-none d-lg-block nav-amazon-search mx-auto">
            <form onSubmit={handleHeaderSearchSubmit} className="input-group">
              <input
                type="text"
                className="form-control nav-search-input"
                placeholder="Search Kanchipuram Sarees, 1-Gram Gold Jewellery..."
                value={headerSearchInput}
                onChange={(e) => setHeaderSearchInput(e.target.value)}
              />
              <div className="input-group-append">
                <button type="submit" className="btn nav-search-btn">
                  <span className="icon-search"></span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Action Controls */}
          <div className="d-flex align-items-center order-lg-last ml-auto ml-lg-0">
            {/* Login Icon */}
            <Link to="/login" className="nav-action-btn mr-2 mr-md-3 text-white" title="Account Login">
              <span className="icon-person" style={{ fontSize: '20px' }}></span>
            </Link>

            {/* Cart Icon Badge */}
            <Link to="/cart" className="nav-action-btn position-relative text-white" title="Shopping Cart">
              <span className="icon-shopping_cart" style={{ fontSize: '22px' }}></span>
              <span className="badge badge-danger badge-pill position-absolute" style={{ top: '-8px', right: '-10px', fontSize: '11px', backgroundColor: '#8B0000' }}>
                {cartCount}
              </span>
            </Link>

            {/* Mobile Navbar Toggle */}
            <button
              className="navbar-toggler ml-3"
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-controls="ftco-nav"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="oi oi-menu"></span> Menu
            </button>
          </div>

          {/* Nav Links Collapse */}
          <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`} id="ftco-nav">
            {/* Amazon Search for Mobile View */}
            <div className="d-lg-none my-3 px-2">
              <form onSubmit={handleHeaderSearchSubmit} className="input-group">
                <input
                  type="text"
                  className="form-control nav-search-input"
                  placeholder="Search sarees & jewellery..."
                  value={headerSearchInput}
                  onChange={(e) => setHeaderSearchInput(e.target.value)}
                />
                <div className="input-group-append">
                  <button type="submit" className="btn nav-search-btn">
                    <span className="icon-search"></span>
                  </button>
                </div>
              </form>
            </div>

            <ul className="navbar-menu-list navbar-nav ml-auto">
              <li className={`nav-item ${isActive('/')}`}>
                <Link to="/" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              </li>
              <li className={`nav-item ${isActive('/shop')}`}>
                <Link to="/shop" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Catalog Shop</Link>
              </li>
              <li className={`nav-item ${isActive('/about')}`}>
                <Link to="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Our Story</Link>
              </li>
              <li className={`nav-item ${isActive('/contact')}`}>
                <Link to="/contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Stores & Contact</Link>
              </li>
              <li className={`nav-item ${isActive('/login')}`}>
                <Link to="/login" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
