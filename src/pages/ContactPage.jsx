import React from 'react';

export const ContactPage = () => {
  return (
    <div className="contact-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="row justify-content-center mb-5 text-center">
          <div className="col-md-10 heading-section">
            <span className="shop-sub-tagline mb-2 d-inline-block">STORE LOCATIONS &amp; SUPPORT</span>
            <h2 className="shop-main-heading mb-2">Visit Our Flagship Hubs</h2>
            <p className="text-muted lead" style={{ fontSize: '16px' }}>
              Experience our pure Kanchipuram silk sarees and 1-gram gold jewellery in person, or schedule a Live Video Call Consultation.
            </p>
          </div>
        </div>

        {/* Store Location Hub Cards */}
        <div className="row mb-5">
          {/* Hyderabad Hub */}
          <div className="col-md-6 mb-4">
            <div className="card border-0 shadow-sm rounded-lg h-100 p-4" style={{ borderTop: '4px solid #7A0016', background: '#ffffff' }}>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="badge badge-pill px-3 py-2 text-white font-weight-bold" style={{ background: 'linear-gradient(135deg, #7A0016 0%, #b8860b 100%)' }}>
                  FLAGSHIP STORE &amp; DISPATCH HUB
                </span>
                <small className="text-success font-weight-bold">Open Today</small>
              </div>
              <h3 className="font-weight-bold mb-2" style={{ color: '#7A0016' }}>
                <span className="icon-map-marker text-danger mr-2"></span> Hyderabad Store
              </h3>
              <p className="text-dark mb-3"><i className="icon-location-arrow mr-2 text-muted"></i> Hyderabad, Telangana, India</p>

              <ul className="list-unstyled mb-4 text-muted small">
                <li className="mb-2">✓ Full Bridal Lounge &amp; Exclusive Kanchipuram Silk Display</li>
                <li className="mb-2">✓ 1-Gram Gold Temple Jewellery Gallery</li>
                <li className="mb-2">✓ Live Video Shopping &amp; Direct Store Pickup</li>
                <li className="mb-2">✓ Same-Day Express Local Delivery across Hyderabad</li>
              </ul>

              <div className="row no-gutters mt-auto">
                <div className="col-6 pr-1">
                  <a href="tel:+917995691819" className="btn btn-outline-dark btn-block py-2 rounded-pill font-weight-bold small">
                    <span className="icon-phone mr-1"></span> Call Store
                  </a>
                </div>
                <div className="col-6 pl-1">
                  <a href="https://wa.me/917995691819?text=Hello%20Lakvena%20Hyderabad%20Team!" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-block py-2 rounded-pill font-weight-bold small text-white" style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}>
                    <span className="icon-phone mr-1"></span> WhatsApp Hub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Visakhapatnam Hub */}
          <div className="col-md-6 mb-4">
            <div className="card border-0 shadow-sm rounded-lg h-100 p-4" style={{ borderTop: '4px solid #D4AF37', background: '#ffffff' }}>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="badge badge-pill px-3 py-2 text-white font-weight-bold" style={{ background: 'linear-gradient(135deg, #b8860b 0%, #7A0016 100%)' }}>
                  REGIONAL BOUTIQUE HUB
                </span>
                <small className="text-success font-weight-bold">Open Today</small>
              </div>
              <h3 className="font-weight-bold mb-2" style={{ color: '#7A0016' }}>
                <span className="icon-map-marker text-warning mr-2"></span> Visakhapatnam Store
              </h3>
              <p className="text-dark mb-3"><i className="icon-location-arrow mr-2 text-muted"></i> Visakhapatnam, Andhra Pradesh, India</p>

              <ul className="list-unstyled mb-4 text-muted small">
                <li className="mb-2">✓ Handloom Silk &amp; Festive Party Wear Display</li>
                <li className="mb-2">✓ Bridal Jewellery Sets &amp; Custom Accessories</li>
                <li className="mb-2">✓ Personalized Styling &amp; Fitting Assistance</li>
                <li className="mb-2">✓ Fast Delivery Across Coastal Andhra Pradesh</li>
              </ul>

              <div className="row no-gutters mt-auto">
                <div className="col-6 pr-1">
                  <a href="tel:+917995691819" className="btn btn-outline-dark btn-block py-2 rounded-pill font-weight-bold small">
                    <span className="icon-phone mr-1"></span> Call Store
                  </a>
                </div>
                <div className="col-6 pl-1">
                  <a href="https://wa.me/917995691819?text=Hello%20Lakvena%20Visakhapatnam%20Team!" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-block py-2 rounded-pill font-weight-bold small text-white" style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}>
                    <span className="icon-phone mr-1"></span> WhatsApp Hub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
