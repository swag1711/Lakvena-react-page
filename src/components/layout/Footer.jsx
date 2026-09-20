import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="ftco-footer ftco-section bg-dark text-white py-5">
      <div className="container">
        {/* Trust & Delivery Feature Bar */}
        <div className="row pb-4 mb-4 border-bottom border-secondary text-center">
          <div className="col-md-4 mb-3 mb-md-0">
            <div className="d-flex align-items-center justify-content-center" style={{ gap: '12px' }}>
              <span className="icon-truck text-warning" style={{ fontSize: '28px' }}></span>
              <div className="text-left">
                <h6 className="mb-0 font-weight-bold text-white" style={{ fontSize: '14px' }}>Express Delivery</h6>
                <small className="text-muted">3-5 Business days delivery &amp; Free Returns</small>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <div className="d-flex align-items-center justify-content-center" style={{ gap: '12px' }}>
              <span className="icon-phone text-warning" style={{ fontSize: '28px' }}></span>
              <div className="text-left">
                <h6 className="mb-0 font-weight-bold text-white" style={{ fontSize: '14px' }}>Call &amp; WhatsApp Support</h6>
                <small className="text-muted">+91 85000 33085</small>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex align-items-center justify-content-center" style={{ gap: '12px' }}>
              <span className="icon-envelope text-warning" style={{ fontSize: '28px' }}></span>
              <div className="text-left">
                <h6 className="mb-0 font-weight-bold text-white" style={{ fontSize: '14px' }}>Official Email</h6>
                <small className="text-muted">lakvenacollections@gmail.com</small>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2 text-warning font-weight-bold">Lakvena Collections</h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', lineHeight: '1.8' }}>
                Lakvena Collections is a premium fashion destination offering timeless 1-gram gold jewellery and carefully curated collections that blend traditional elegance with modern style. We are committed to quality, craftsmanship, and creating beautiful experiences for every celebration.
              </p>
              <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-4 d-flex">
                <li className="mr-2">
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="d-flex justify-content-center align-items-center">
                    <span className="icon-facebook"></span>
                  </a>
                </li>
                <li className="mr-2">
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="d-flex justify-content-center align-items-center">
                    <span className="icon-instagram"></span>
                  </a>
                </li>
                <li className="mr-2">
                  <a href="https://www.youtube.com/@Lakvena" target="_blank" rel="noopener noreferrer" className="d-flex justify-content-center align-items-center">
                    <span className="icon-youtube"></span>
                  </a>
                </li>
                <li className="mr-2">
                  <a href="https://wa.me/918500033085" target="_blank" rel="noopener noreferrer" className="d-flex justify-content-center align-items-center">
                    <span className="icon-phone"></span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2 text-warning">Quick Links</h2>
              <ul className="list-unstyled">
                <li><Link to="/shop" className="py-2 d-block">Temple Harams &amp; Necklaces</Link></li>
                <li><Link to="/shop" className="py-2 d-block">Antique Kundan Jhumkas</Link></li>
                <li><Link to="/shop" className="py-2 d-block">1-Gram Gold Jewellery</Link></li>
                <li><Link to="/about" className="py-2 d-block">Our Brand Story</Link></li>
                <li><Link to="/contact" className="py-2 d-block">Store Locations</Link></li>
                <li><Link to="/crm" className="py-2 d-block text-warning font-weight-bold">Store Leads &amp; CRM 👥</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2 text-warning">Customer Care</h2>
              <div className="block-23 mb-3">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <span className="icon icon-map-marker text-warning mr-2"></span>
                    <span className="text">Hyderabad &amp; Visakhapatnam, India</span>
                  </li>
                  <li className="mb-2">
                    <a href="tel:+918500033085">
                      <span className="icon icon-phone text-warning mr-2"></span>
                      <span className="text">+91 85000 33085</span>
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="mailto:lakvenacollections@gmail.com">
                      <span className="icon icon-envelope text-warning mr-2"></span>
                      <span className="text">lakvenacollections@gmail.com</span>
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="https://wa.me/918500033085" target="_blank" rel="noopener noreferrer">
                      <span className="icon icon-whatsapp text-success mr-2"></span>
                      <span className="text">Live Video Shopping Booking</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="row pt-4 border-top border-secondary">
          <div className="col-md-12 text-center">
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>
              Copyright &copy; {new Date().getFullYear()} Lakvena Collections. All rights reserved. | Elegance Woven with Tradition
            </p>
            <div className="d-flex align-items-center justify-content-center flex-wrap mt-2" style={{ gap: '10px' }}>
              <Link to="/crm" className="btn btn-sm font-weight-bold rounded-pill text-white shadow-sm px-3 py-1.5" style={{ backgroundColor: '#7A0016', border: '1.5px solid #FFD700', fontSize: '12.5px' }}>
                👥 Store Leads &amp; CRM Dashboard
              </Link>
              <button onClick={scrollToTop} className="btn btn-sm btn-outline-warning rounded-pill px-3 py-1.5">
                <span className="icon-arrow-up mr-1"></span> Back to Top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
