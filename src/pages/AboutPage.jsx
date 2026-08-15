import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage = () => {
  return (
    <div className="about-page-content py-5 bg-light">
      <div className="container">
        {/* Brand Banner Header */}
        <div className="row justify-content-center mb-5 text-center">
          <div className="col-md-10 heading-section">
            <span className="shop-sub-tagline mb-2 d-inline-block">ELEGANCE WOVEN WITH TRADITION</span>
            <h2 className="shop-main-heading mb-3">Our Brand Story</h2>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '750px', fontSize: '16px' }}>
              Lakvena Collections is a premium fashion destination offering timeless sarees and carefully curated collections that blend traditional elegance with modern style. We are committed to quality, craftsmanship, and creating beautiful experiences for every celebration.
            </p>
          </div>
        </div>

        {/* Video & Narrative Section */}
        <div className="row align-items-center mb-5 bg-white p-4 rounded-lg shadow-sm" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
          <div className="col-md-6 mb-4 mb-md-0 position-relative">
            <img src="/images/L-about1.png" alt="Lakvena Craftsmanship" className="img-fluid rounded shadow" style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', background: '#fdfbf7' }} />
            <a href="https://www.youtube.com/@Lakvena" target="_blank" rel="noopener noreferrer" className="icon-video popup-vimeo d-flex justify-content-center align-items-center position-absolute" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70px', height: '70px', background: '#7A0016', borderRadius: '50%', color: '#FFD700', fontSize: '24px', boxShadow: '0 0 25px rgba(122,0,22,0.6)' }}>
              <span className="icon-play"></span>
            </a>
          </div>

          <div className="col-md-6 pl-md-5">
            <span className="text-warning font-weight-bold text-uppercase" style={{ letterSpacing: '2px', fontSize: '13px' }}>
              HANDCRAFTED HERITAGE
            </span>
            <h3 className="font-weight-bold mb-3" style={{ color: '#7A0016', fontSize: '28px' }}>
              Preserving Indian Artistry &amp; Heritage
            </h3>
            <p className="text-muted" style={{ fontSize: '15px', lineHeight: '1.8' }}>
              From master weavers in Kanchipuram and Banaras to skilled goldsmiths in South India, every product in our catalog undergoes rigorous quality checks. We believe that a saree is not just attire—it is an heirloom passed down through generations.
            </p>

            {/* 3 Core Value Pillars */}
            <div className="row mt-4">
              <div className="col-4 text-center">
                <div className="p-2 rounded" style={{ background: '#FAF6EE', border: '1px solid rgba(212,175,55,0.3)' }}>
                  <span className="icon-check text-success font-weight-bold" style={{ fontSize: '20px' }}></span>
                  <h6 className="font-weight-bold mt-2 mb-0" style={{ fontSize: '12px', color: '#5E0011' }}>Trusted Quality</h6>
                </div>
              </div>
              <div className="col-4 text-center">
                <div className="p-2 rounded" style={{ background: '#FAF6EE', border: '1px solid rgba(212,175,55,0.3)' }}>
                  <span className="icon-gift text-danger font-weight-bold" style={{ fontSize: '20px' }}></span>
                  <h6 className="font-weight-bold mt-2 mb-0" style={{ fontSize: '12px', color: '#5E0011' }}>Premium Packaging</h6>
                </div>
              </div>
              <div className="col-4 text-center">
                <div className="p-2 rounded" style={{ background: '#FAF6EE', border: '1px solid rgba(212,175,55,0.3)' }}>
                  <span className="icon-heart text-warning font-weight-bold" style={{ fontSize: '20px' }}></span>
                  <h6 className="font-weight-bold mt-2 mb-0" style={{ fontSize: '12px', color: '#5E0011' }}>Customer Joy</h6>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Link to="/shop" className="btn btn-primary px-4 py-3 rounded-pill font-weight-bold">
                Browse Full Catalog <i className="icon-arrow-right ml-1"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* Counter Section */}
        <section className="ftco-section ftco-counter img my-4 rounded-lg overflow-hidden" id="section-counter" style={{ background: "linear-gradient(135deg, rgba(10,4,4,0.4) 0%, rgba(35,12,12,0.5) 100%), url('/images/L1-bg4.png') center/cover no-repeat", borderTop: '2px solid #FFD700', borderBottom: '2px solid #FFD700' }}>
          <div className="container py-4">
            <div className="row justify-content-center">
              <div className="col-md-11">
                <div className="row">
                  <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                    <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                      <div className="text">
                        <strong className="number" style={{ color: '#FFD700', fontSize: '36px', fontWeight: '800' }}>1,500+</strong>
                        <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Happy Customers</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                    <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                      <div className="text">
                        <strong className="number" style={{ color: '#FFD700', fontSize: '36px', fontWeight: '800' }}>150+</strong>
                        <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Premium Designs</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                    <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                      <div className="text">
                        <strong className="number" style={{ color: '#FFD700', fontSize: '36px', fontWeight: '800' }}>500+</strong>
                        <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Jewellery Collections</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                    <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                      <div className="text">
                        <strong className="number" style={{ color: '#FFD700', fontSize: '36px', fontWeight: '800' }}>100%</strong>
                        <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Customer Satisfaction</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
