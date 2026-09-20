import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useSearch } from '../../context/SearchContext';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerSearchInput, setHeaderSearchInput] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const location = useLocation();
  const { cartCount } = useCart();
  const { openSearch } = useSearch();

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);

      if (winScroll > 80) {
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
      {/* Top Gold Scroll Progress Bar Line */}
      <div 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: `${scrollProgress}%`, 
          height: '3.5px', 
          background: 'linear-gradient(90deg, #FFD700 0%, #E6C200 50%, #FFD700 100%)', 
          zIndex: 99999999, 
          boxShadow: '0 0 10px rgba(255, 215, 0, 0.9)', 
          transition: 'width 0.08s ease-out', 
          pointerEvents: 'none' 
        }} 
      />

      {/* Main Navbar */}
      <nav className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light ${isScrolled ? 'scrolled awake' : ''}`} id="ftco-navbar">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src="/images/Lakvena_logo_1-removebg-preview.png" alt="Lakvena Collections" style={{ height: '52px', width: 'auto', marginRight: '12px', filter: 'drop-shadow(0 2px 8px rgba(212,175,55,0.45))' }} />
            <div className="d-flex flex-column justify-content-center">
              <span className="brand-title-text">LAKVENA</span>
              <small className="brand-subtitle-text">COLLECTIONS</small>
            </div>
          </Link>

          {/* Amazon Style Search Bar (Desktop View) */}
          <div className="d-none d-lg-block nav-amazon-search mx-auto">
            <form onSubmit={handleHeaderSearchSubmit} className="input-group">
              <input
                type="text"
                className="form-control nav-search-input"
                placeholder="Search Temple Harams, Kundan Jhumkas, 1-Gram Gold Jewellery..."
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
                  placeholder="Search 1-gram gold jewellery..."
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
                <Link to="/contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Stores &amp; Contact</Link>
              </li>
              <li className={`nav-item ${isActive('/login')}`}>
                <Link to="/login" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Always-Visible Search Bar Strip */}
      <div className="d-lg-none py-2 px-3" style={{ background: 'rgba(15,6,6,0.98)', borderBottom: '1px solid rgba(212,175,55,0.3)' }}>
        <form onSubmit={handleHeaderSearchSubmit} className="input-group shadow-sm">
          <input
            type="text"
            className="form-control"
            placeholder="Search harams, jhumkas, gold chains, chokers..."
            value={headerSearchInput}
            onChange={(e) => setHeaderSearchInput(e.target.value)}
            style={{ borderRadius: '20px 0 0 20px', fontSize: '13px', border: '1px solid rgba(212,175,55,0.5)', background: '#ffffff', color: '#111', height: '38px', paddingLeft: '14px' }}
          />
          <div className="input-group-append">
            <button type="submit" className="btn text-white font-weight-bold" style={{ backgroundColor: '#7A0016', borderRadius: '0 20px 20px 0', borderColor: 'rgba(212,175,55,0.5)', height: '38px', padding: '0 16px' }}>
              <span className="icon-search"></span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
