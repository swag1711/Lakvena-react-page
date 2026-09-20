import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const HomePage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showSareeModal, setShowSareeModal] = useState(true);

  const handleCloseSareeModal = () => {
    setShowSareeModal(false);
  };

  const bestSellers = [
    productsData.find(p => p.id === 27),
    productsData.find(p => p.id === 28),
    productsData.find(p => p.id === 37),
    productsData.find(p => p.id === 33),
    productsData.find(p => p.id === 14),
    productsData.find(p => p.id === 22),
    productsData.find(p => p.id === 3),
    productsData.find(p => p.id === 13)
  ].filter(Boolean);

  const trendingProducts = [
    productsData.find(p => p.id === 16),
    productsData.find(p => p.id === 13),
    productsData.find(p => p.id === 10),
    productsData.find(p => p.id === 9),
    productsData.find(p => p.id === 11),
    productsData.find(p => p.id === 25),
    productsData.find(p => p.id === 37),
    productsData.find(p => p.id === 7)
  ].filter(Boolean);

  const filteredTrending = activeTab === 'all' 
    ? trendingProducts 
    : trendingProducts.filter(p => p.category === activeTab);

  return (
    <div className="home-page-content">
      {/* ================= HERO SECTION ================= */}
      <section id="home-section" className="hero position-relative" style={{ touchAction: 'pan-y' }}>
        <div className="home-slider d-block" style={{ touchAction: 'pan-y' }}>
          <div className="slider-item d-flex align-items-center py-5" style={{ backgroundImage: 'url(/images/L-bg1.png)', backgroundSize: 'cover', backgroundPosition: 'center center', minHeight: 'calc(100vh - 80px)', touchAction: 'pan-y' }}>
            <div className="overlay" style={{ background: 'linear-gradient(135deg, rgba(10,4,4,0.80) 0%, rgba(60,10,20,0.88) 100%)' }}></div>
            <div className="container py-4">
              <div className="row slider-text justify-content-center align-items-center" style={{ touchAction: 'pan-y' }}>
                <div className="col-12 col-md-10 col-lg-8 ftco-animate text-center px-3">
                  {/* Rotating Emblem Logo */}
                  <div className="hero-graphic mb-3 mx-auto" style={{ width: '100px', height: '100px' }}>
                    <img
                      src="/images/L-logo.png"
                      alt="Lakvena Logo Emblem"
                      style={{ width: '100%', height: '100%', borderRadius: '50%', border: '3px solid #FFD700', boxShadow: '0 0 25px rgba(255,215,0,0.4)', objectFit: 'cover' }}
                    />
                  </div>

                  <span className="subheading text-warning font-weight-bold d-block mb-2" style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: 'clamp(12px, 3.5vw, 15px)' }}>
                    Elegance Woven with Tradition
                  </span>
                  <h1 className="mb-3 text-white font-weight-bold" style={{ fontSize: 'clamp(24px, 6vw, 42px)', lineHeight: 1.25, textShadow: '0 4px 15px rgba(0,0,0,0.9)' }}>
                    Elegant Traditional Jewellery Online
                  </h1>
                  <p className="lead mb-4 text-white-50 font-weight-bold" style={{ fontSize: '1.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                    Discover 24ct finish 1-gram gold harams, antique jhumkas, CZ chandbalis, and royal bridal chokers.
                  </p>
                  <div>
                    <Link to="/shop" className="btn btn-primary py-3 px-4 px-md-5 rounded-pill font-weight-bold shadow-lg" style={{ fontSize: 'clamp(13px, 3.5vw, 15px)', letterSpacing: '0.5px' }}>
                      Explore Collection <i className="icon-arrow-right ml-2"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORY QUICK PILLS STRIP ================= */}
      <section className="py-3 bg-white border-bottom shadow-xs">
        <div className="container">
          <div className="d-flex align-items-center justify-content-start justify-content-md-center overflow-auto py-2" style={{ gap: '10px', scrollbarWidth: 'none' }}>
            <Link to="/shop" className="btn btn-sm font-weight-bold px-3 py-2 rounded-pill text-white" style={{ backgroundColor: '#7A0016', whiteSpace: 'nowrap' }}>
              🌟 All Collections
            </Link>
            <Link to="/shop?category=harams" className="btn btn-sm btn-outline-dark font-weight-bold px-3 py-2 rounded-pill" style={{ borderColor: '#D4AF37', color: '#7A0016', whiteSpace: 'nowrap' }}>
              👑 1-Gram Gold Harams
            </Link>
            <Link to="/shop?category=jhumkas" className="btn btn-sm btn-outline-dark font-weight-bold px-3 py-2 rounded-pill" style={{ borderColor: '#D4AF37', color: '#7A0016', whiteSpace: 'nowrap' }}>
              💎 Temple Jhumkas
            </Link>
            <Link to="/shop?category=necklaces" className="btn btn-sm btn-outline-dark font-weight-bold px-3 py-2 rounded-pill" style={{ borderColor: '#D4AF37', color: '#7A0016', whiteSpace: 'nowrap' }}>
              💖 CZ &amp; Kemp Necklaces
            </Link>
            <Link to="/shop?category=chandbalis" className="btn btn-sm btn-outline-dark font-weight-bold px-3 py-2 rounded-pill" style={{ borderColor: '#D4AF37', color: '#7A0016', whiteSpace: 'nowrap' }}>
              🌸 Crescent Chandbalis
            </Link>
            <Link to="/shop?category=bangles" className="btn btn-sm btn-outline-dark font-weight-bold px-3 py-2 rounded-pill" style={{ borderColor: '#D4AF37', color: '#7A0016', whiteSpace: 'nowrap' }}>
              ✨ Antique Bangles
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WELCOME TO LAKVENA COLLECTIONS SECTION ================= */}
      <section className="ftco-section bg-white py-4 py-md-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Image Showcase Column */}
            <div className="col-lg-5 col-md-6 mb-4 mb-md-0 text-center">
              <div 
                className="img-about p-3 position-relative bg-white rounded-lg shadow-sm" 
                style={{ border: '1.5px solid rgba(212,175,55,0.35)', background: '#FAF6EE' }}
              >
                <img 
                  src="/images/L-about1.png" 
                  alt="Welcome to Lakvena Collections" 
                  className="img-fluid rounded" 
                  style={{ width: '100%', maxHeight: '420px', objectFit: 'contain' }} 
                />
                <div 
                  className="position-absolute bottom-0 right-0 m-3 px-3 py-2 bg-white rounded-pill shadow-sm d-none d-sm-block"
                  style={{ border: '1px solid #FFD700' }}
                >
                  <small className="font-weight-bold text-dark" style={{ color: '#7A0016' }}>✨ Handcrafted Elegance</small>
                </div>
              </div>
            </div>

            {/* Content & Pillars Column */}
            <div className="col-lg-7 col-md-6 pl-md-4">
              <div className="heading-section">
                <span 
                  className="badge badge-pill font-weight-bold px-3 py-2 mb-2 d-inline-block"
                  style={{ backgroundColor: '#F7EDD4', color: '#7A0016', fontSize: '12px', letterSpacing: '1px' }}
                >
                  1 Gram Gold Jewellery
                </span>
                <h2 className="mb-3 font-weight-bold" style={{ color: '#7A0016', fontSize: '30px', fontFamily: 'serif' }}>
                  About Lakvena Collections
                </h2>
                <p className="mb-2" style={{ fontSize: '15px', lineHeight: '1.8', color: '#333' }}>
                  <strong>Lakvena Collections</strong> offers elegant and traditional jewellery inspired by timeless Indian designs. Explore our collection of Kemp jewellery, temple jewellery, chokers, harams, earrings and more. We focus on beautiful designs at affordable prices, with convenient online shopping and customer support.
                </p>
                <p className="mb-4" style={{ fontSize: '14px', lineHeight: '1.7', color: '#666' }}>
                  Discover our handpicked temple harams, antique jhumkas, CZ chandbalis, and exquisite 1-gram gold jewellery sets tailored to make every occasion memorable.
                </p>

                {/* 3 Value Pillars Grid */}
                <div className="row mb-4">
                  <div className="col-sm-4 mb-3 mb-sm-0">
                    <div 
                      className="p-3 bg-white rounded-lg h-100 text-center shadow-xs"
                      style={{ border: '1px solid rgba(212,175,55,0.3)', background: '#FAF6EE' }}
                    >
                      <div className="icon-box mb-2" style={{ color: '#7A0016', fontSize: '24px' }}>
                        <i className="icon-star"></i>
                      </div>
                      <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '13px' }}>Trusted Quality</h6>
                      <p className="text-muted mb-0" style={{ fontSize: '11px', lineHeight: '1.4' }}>
                        Carefully selected jewellery &amp; 1-gram gold jewellery with authentic finishing.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-4 mb-3 mb-sm-0">
                    <div 
                      className="p-3 bg-white rounded-lg h-100 text-center shadow-xs"
                      style={{ border: '1px solid rgba(212,175,55,0.3)', background: '#FAF6EE' }}
                    >
                      <div className="icon-box mb-2" style={{ color: '#7A0016', fontSize: '24px' }}>
                        <i className="icon-gift"></i>
                      </div>
                      <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '13px' }}>Premium Packaging</h6>
                      <p className="text-muted mb-0" style={{ fontSize: '11px', lineHeight: '1.4' }}>
                        Luxury gift packaging that makes every delivery feel special.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-4">
                    <div 
                      className="p-3 bg-white rounded-lg h-100 text-center shadow-xs"
                      style={{ border: '1px solid rgba(212,175,55,0.3)', background: '#FAF6EE' }}
                    >
                      <div className="icon-box mb-2" style={{ color: '#7A0016', fontSize: '24px' }}>
                        <i className="icon-heart"></i>
                      </div>
                      <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '13px' }}>Customer Happiness</h6>
                      <p className="text-muted mb-0" style={{ fontSize: '11px', lineHeight: '1.4' }}>
                        Affordable pricing, dedicated support, and 100% satisfaction guaranteed.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="d-flex flex-wrap align-items-center" style={{ gap: '10px' }}>
                  <Link to="/shop" className="btn btn-sm px-4 py-2 rounded-pill font-weight-bold text-white" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
                    Explore Shop <i className="icon-shopping_cart ml-1"></i>
                  </Link>
                  <Link to="/about" className="btn btn-sm btn-outline-dark px-4 py-2 rounded-pill font-weight-bold" style={{ borderColor: '#d4af37', color: '#7A0016' }}>
                    Read Our Story <i className="icon-arrow-right ml-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VISUAL SHOP BY CATEGORY GRID WITH 3D ICONS ================= */}
      <section className="ftco-section bg-light py-5 border-top border-bottom" style={{ borderColor: 'rgba(212,175,55,0.2) !important' }}>
        <div className="container">
          <div className="row justify-content-center mb-4 text-center">
            <div className="col-md-10 heading-section">
              <span className="badge badge-pill font-weight-bold px-3 py-2 mb-2 d-inline-block" style={{ backgroundColor: '#F7EDD4', color: '#7A0016', fontSize: '12px' }}>✨ Curated Collections</span>
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Shop Kemp &amp; Temple Jewellery</h2>
              <p className="text-muted" style={{ maxWidth: '620px', margin: '0 auto' }}>
                Explore 24ct gold finish traditional jewellery handcrafted for every special occasion.
              </p>
            </div>
          </div>

          <div className="row">
            {/* Cat 1: 1-Gram Gold Harams */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=harams" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-haram.jpg" alt="1-Gram Gold Harams" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>1-Gram Gold Harams</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>5 Designs</span>
              </Link>
            </div>

            {/* Cat 2: Antique Jhumkas */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=jhumkas" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-jhumka.jpg" alt="Antique Jhumkas" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>Antique Jhumkas</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>5 Designs</span>
              </Link>
            </div>

            {/* Cat 3: Kundan Chokers */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=chokers" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-choker.jpg" alt="Kundan Chokers" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>Kundan Chokers</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>8 Designs</span>
              </Link>
            </div>

            {/* Cat 4: Gold Chains */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=chains" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-chain.jpg" alt="Gold Chains" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>Gold Chains</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>3 Designs</span>
              </Link>
            </div>

            {/* Cat 5: Bangles & Bracelets */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=bangles" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-bangle.jpg" alt="Bangles &amp; Bracelets" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>Bangles &amp; Bracelets</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>4 Designs</span>
              </Link>
            </div>

            {/* Cat 6: Temple Gold Collection */}
            <div className="col-6 col-md-4 col-lg-2 mb-4">
              <Link to="/shop?category=temple" className="category-card text-center d-block p-3 bg-white rounded shadow-sm text-decoration-none h-100 border" style={{ border: '1px solid rgba(212,175,55,0.4)', transition: 'all 0.3s ease' }}>
                <div className="cat-img-box mb-3 rounded-circle mx-auto overflow-hidden shadow-sm position-relative" style={{ width: '100px', height: '100px', border: '3px solid #FFD700', background: '#FFFDF9' }}>
                  <img src="/images/cat-3d-temple.jpg" alt="Temple Gold Collection" className="img-fluid w-100 h-100" style={{ objectFit: 'cover', transform: 'scale(1.05)' }} />
                </div>
                <h6 className="font-weight-bold mb-1" style={{ color: '#7A0016', fontSize: '14px' }}>Temple Gold Collection</h6>
                <span className="badge badge-pill text-dark font-weight-bold" style={{ backgroundColor: '#F7EDD4', border: '1px solid #D4AF37' }}>4 Designs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BEST SELLERS 8-PRODUCT SHOWCASE ================= */}
      <section className="ftco-section bg-light py-5">
        <div className="container">
          <div className="row justify-content-center mb-4 text-center">
            <div className="col-md-10 heading-section">
              <span className="badge badge-pill font-weight-bold px-3 py-2 mb-2 d-inline-block" style={{ backgroundColor: '#F7EDD4', color: '#7A0016' }}>Our Signature Collection</span>
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Best Selling Jewellery</h2>
              <p className="text-muted" style={{ maxWidth: '650px', margin: '0 auto' }}>
                Discover our top-rated 24ct gold finish temple harams, antique jhumkas, and royal bridal choker sets.
              </p>
            </div>
          </div>

          <div className="row">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/shop" className="btn btn-outline-dark px-5 py-3 rounded-pill font-weight-bold shadow-sm" style={{ borderColor: '#7A0016', color: '#7A0016' }}>
              View All Best Sellers ({productsData.length}+ Items) <i className="icon-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= TRENDING & NEW ARRIVALS GRID (8 PRODUCTS) ================= */}
      <section className="ftco-section bg-white py-5">
        <div className="container">
          <div className="row justify-content-center mb-4 text-center">
            <div className="col-md-10 heading-section">
              <span className="badge badge-pill font-weight-bold px-3 py-2 mb-2 d-inline-block" style={{ backgroundColor: '#F7EDD4', color: '#7A0016' }}>Fresh In Store</span>
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Temple Jewellery Collection</h2>
              <p className="text-muted">
                Explore handpicked new additions in temple jewelry, crescent chandbalis, and antique gold harams.
              </p>

              {/* Category Filter Tabs */}
              <div className="d-flex justify-content-center flex-wrap mt-3" style={{ gap: '8px' }}>
                <button 
                  onClick={() => setActiveTab('all')}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 ${activeTab === 'all' ? 'btn-primary' : 'btn-outline-dark'}`}
                  style={activeTab === 'all' ? { backgroundColor: '#7A0016', borderColor: '#7A0016' } : { borderColor: '#d4af37', color: '#7A0016' }}
                >
                  All Trending
                </button>
                <button 
                  onClick={() => setActiveTab('harams')}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 ${activeTab === 'harams' ? 'btn-primary' : 'btn-outline-dark'}`}
                  style={activeTab === 'harams' ? { backgroundColor: '#7A0016', borderColor: '#7A0016' } : { borderColor: '#d4af37', color: '#7A0016' }}
                >
                  Gold Harams
                </button>
                <button 
                  onClick={() => setActiveTab('jhumkas')}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 ${activeTab === 'jhumkas' ? 'btn-primary' : 'btn-outline-dark'}`}
                  style={activeTab === 'jhumkas' ? { backgroundColor: '#7A0016', borderColor: '#7A0016' } : { borderColor: '#d4af37', color: '#7A0016' }}
                >
                  Jhumkas &amp; Earrings
                </button>
                <button 
                  onClick={() => setActiveTab('necklaces')}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 ${activeTab === 'necklaces' ? 'btn-primary' : 'btn-outline-dark'}`}
                  style={activeTab === 'necklaces' ? { backgroundColor: '#7A0016', borderColor: '#7A0016' } : { borderColor: '#d4af37', color: '#7A0016' }}
                >
                  Necklace Sets
                </button>
              </div>
            </div>
          </div>

          <div className="row">
            {filteredTrending.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/shop" className="btn text-white px-5 py-3 rounded-pill font-weight-bold shadow-lg" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
              Explore Full E-Commerce Shop ({productsData.length}+ Products) <i className="icon-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= COLLECTION SHOWCASE SECTION ================= */}
      <section className="ftco-section ftco-choose py-5 bg-light">
        <div className="container">
          {/* Row 1: Premium Temple & Kundan Jewellery Collection */}
          <div className="row mb-5 align-items-center" style={{ background: '#ffffff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(122, 0, 22, 0.08)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
            <div className="col-md-7 p-0 d-flex align-items-center justify-content-center" style={{ background: '#FAF6EE' }}>
              <img src="/images/product-jhumka-lakshmi-pink-ruby.jpg" alt="Heritage Temple Jewellery Collection" className="img-fluid w-100" style={{ objectFit: 'cover', maxHeight: '440px' }} />
            </div>
            <div className="col-md-5 p-4 p-md-5">
              <div className="text">
                <span className="shop-sub-tagline mb-2 d-inline-block" style={{ color: '#7A0016', fontWeight: '700' }}>Handcrafted Heritage</span>
                <h2 className="mb-3" style={{ color: '#7A0016', fontWeight: '800', fontSize: '26px' }}>
                  24ct Gold Finish Temple &amp; Kundan Jewellery
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#555' }}>
                  Explore our exclusive 1-gram gold temple harams, antique Lakshmi jhumkas, and peacock CZ crescent chandbalis crafted with rich ruby and emerald accents for weddings and grand celebrations.
                </p>
                <p className="mt-4 mb-0">
                  <Link to="/shop" className="btn btn-sm px-4 py-2 rounded-pill font-weight-bold text-white" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
                    Explore Jewellery <i className="icon-arrow-right ml-1"></i>
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Bridal Choker & Silk Collection */}
          <div className="row align-items-center" style={{ background: '#ffffff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(122, 0, 22, 0.08)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
            <div className="col-md-7 order-md-last p-0 d-flex align-items-center justify-content-center" style={{ background: '#FAF6EE' }}>
              <img src="/images/product-set-ruby-emerald-kemp-grand-choker.jpg" alt="Royal Bridal Choker Collection" className="img-fluid w-100" style={{ objectFit: 'cover', maxHeight: '440px' }} />
            </div>
            <div className="col-md-5 p-4 p-md-5">
              <div className="text text-2">
                <span className="shop-sub-tagline mb-2 d-inline-block" style={{ color: '#7A0016', fontWeight: '700' }}>Royal Bridal Couture</span>
                <h2 className="mb-3" style={{ color: '#7A0016', fontWeight: '800', fontSize: '26px' }}>
                  Grand Royal Bridal Chokers
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#555' }}>
                  Complete your bridal couture with multi-row ruby kemp grid chokers, crescent moon gold necklaces, and handpicked Kanchipuram silk sarees tailored to make every occasion unforgettable.
                </p>
                <p className="mt-4 mb-0">
                  <Link to="/shop" className="btn btn-sm px-4 py-2 rounded-pill font-weight-bold text-white" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
                    Explore Bridal Sets <i className="icon-arrow-right ml-1"></i>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SAREES COMING SOON SECTION ================= */}
      <section className="ftco-section position-relative py-5 my-4" style={{ background: 'linear-gradient(135deg, #3D040A 0%, #7A0016 50%, #2A0206 100%)', borderTop: '2px solid #D4AF37', borderBottom: '2px solid #D4AF37', color: '#ffffff', overflow: 'hidden' }}>
        {/* Ambient Glow Backdrop */}
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,215,0,0.15) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }}></div>
        
        <div className="container position-relative py-3">
          <div className="row align-items-center">
            {/* Left Column: Saree Showcase Banner */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="position-relative p-2" style={{ borderRadius: '24px', background: 'linear-gradient(135deg, rgba(255,215,0,0.4) 0%, rgba(212,175,55,0.1) 100%)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                <img 
                  src="/images/sarees-coming-soon.jpg" 
                  alt="Lakvena Pure Silk Sarees Collection Coming Soon" 
                  className="img-fluid w-100 rounded" 
                  style={{ borderRadius: '20px', objectFit: 'cover', maxHeight: '480px', border: '1px solid rgba(255,215,0,0.3)' }}
                />
                {/* Floating Badges */}
                <div className="position-absolute" style={{ top: '20px', left: '20px', background: 'rgba(10, 4, 4, 0.85)', backdropFilter: 'blur(8px)', border: '1px solid #FFD700', borderRadius: '30px', padding: '6px 16px', color: '#FFD700', fontWeight: '700', fontSize: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
                  ✨ Launching Soon • Festive 2026
                </div>
                <div className="position-absolute d-none d-sm-block" style={{ bottom: '20px', right: '20px', background: 'rgba(10, 4, 4, 0.88)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,215,0,0.5)', borderRadius: '16px', padding: '10px 18px', color: '#FFFFFF', textAlign: 'left', maxWidth: '240px', boxShadow: '0 8px 25px rgba(0,0,0,0.4)' }}>
                  <span style={{ color: '#FFD700', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>Craftsmanship</span>
                  <small style={{ fontSize: '12px', color: '#E5E5E5' }}>Pure Kanchipuram &amp; Banarasi Zari Weaves</small>
                </div>
              </div>
            </div>

            {/* Right Column: Announcement & VIP Notification */}
            <div className="col-lg-6 pl-lg-5">
              <div className="p-3">
                <span className="badge px-3 py-2 mb-3" style={{ background: 'rgba(255, 215, 0, 0.15)', color: '#FFD700', border: '1px solid #FFD700', borderRadius: '20px', fontSize: '12px', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: '800' }}>
                  🥻 New Category Announcement
                </span>

                <h2 className="text-white font-weight-bold mb-3" style={{ fontSize: 'clamp(28px, 4.5vw, 40px)', lineHeight: '1.2' }}>
                  Pure Silk Sarees <span style={{ color: '#FFD700' }}>Coming Soon</span>
                </h2>

                <p className="lead mb-4" style={{ color: '#F3E5AB', fontSize: '16px', lineHeight: '1.7' }}>
                  Elevate your traditional wardrobe with Lakvena’s upcoming signature saree line. Perfectly paired with our 1-Gram Gold Jewellery, each drape features authentic weaves, rich zari work, and royal festive shades.
                </p>

                {/* Highlights Grid */}
                <div className="row mb-4">
                  <div className="col-6 mb-3">
                    <div className="p-3" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <h6 style={{ color: '#FFD700', fontWeight: '700', margin: 0, fontSize: '14px' }}>🧵 Kanchipuram Pattu</h6>
                      <small style={{ color: '#D1D1D1', fontSize: '12px' }}>Bridal Silk Sarees</small>
                    </div>
                  </div>
                  <div className="col-6 mb-3">
                    <div className="p-3" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <h6 style={{ color: '#FFD700', fontWeight: '700', margin: 0, fontSize: '14px' }}>👑 Banarasi Brocades</h6>
                      <small style={{ color: '#D1D1D1', fontSize: '12px' }}>Heritage Zari Weaves</small>
                    </div>
                  </div>
                  <div className="col-6 mb-2">
                    <div className="p-3" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <h6 style={{ color: '#FFD700', fontWeight: '700', margin: 0, fontSize: '14px' }}>🌸 Organza &amp; Chiffon</h6>
                      <small style={{ color: '#D1D1D1', fontSize: '12px' }}>Lightweight Elegance</small>
                    </div>
                  </div>
                  <div className="col-6 mb-2">
                    <div className="p-3" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <h6 style={{ color: '#FFD700', fontWeight: '700', margin: 0, fontSize: '14px' }}>✨ 100% Pure Zari</h6>
                      <small style={{ color: '#D1D1D1', fontSize: '12px' }}>Handwoven Quality</small>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-wrap align-items-center">
                  <a 
                    href="https://api.whatsapp.com/send?phone=918500033085&text=Hello%20Lakvena!%20Please%20notify%20me%20when%20your%20Pure%20Silk%20Saree%20Collection%20launches." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-success font-weight-bold px-4 py-3 rounded-pill shadow-lg mr-3 mb-2 d-inline-flex align-items-center"
                    style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '14px', letterSpacing: '0.5px' }}
                  >
                    <span className="icon-phone mr-2" style={{ fontSize: '18px' }}></span> Get Early Alert on WhatsApp
                  </a>
                  <Link 
                    to="/shop" 
                    className="btn btn-outline-warning font-weight-bold px-4 py-3 rounded-pill mb-2"
                    style={{ color: '#FFD700', borderColor: '#FFD700', fontSize: '14px' }}
                  >
                    Browse Jewellery <i className="icon-arrow-right ml-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COUNTER SECTION ================= */}
      <section className="ftco-section ftco-counter img" id="section-counter" style={{ background: "linear-gradient(135deg, rgba(10,4,4,0.4) 0%, rgba(35,12,12,0.5) 100%), url('/images/L1-bg4.png') center/cover no-repeat", borderTop: '2px solid #FFD700', borderBottom: '2px solid #FFD700' }}>
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-11">
              <div className="row">
                <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                  <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                    <div className="text">
                      <strong className="number" style={{ color: '#FFD700', fontSize: '38px', fontWeight: '800' }}>1,500+</strong>
                      <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Happy Customers</span>
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                  <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                    <div className="text">
                      <strong className="number" style={{ color: '#FFD700', fontSize: '38px', fontWeight: '800' }}>150+</strong>
                      <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Premium Designs</span>
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                  <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                    <div className="text">
                      <strong className="number" style={{ color: '#FFD700', fontSize: '38px', fontWeight: '800' }}>500+</strong>
                      <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Jewellery Collections</span>
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3 d-flex justify-content-center counter-wrap mb-3 mb-md-0">
                  <div className="block-18 text-center p-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '16px', width: '100%', backdropFilter: 'blur(4px)' }}>
                    <div className="text">
                      <strong className="number" style={{ color: '#FFD700', fontSize: '38px', fontWeight: '800' }}>100%</strong>
                      <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginTop: '6px' }}>Customer Satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/* ================= SAREES COMING SOON POPUP MODAL ================= */}
      {showSareeModal && (
        <div 
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 999999, 
            backgroundColor: 'rgba(10, 4, 4, 0.88)', 
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '15px'
          }}
        >
          <div 
            className="position-relative w-100 shadow-lg overflow-hidden" 
            style={{ 
              maxWidth: '850px', 
              borderRadius: '24px', 
              background: 'linear-gradient(135deg, #3D040A 0%, #7A0016 60%, #2A0206 100%)', 
              border: '2px solid #FFD700',
              color: '#FFFFFF'
            }}
          >
            {/* Close Button */}
            <button 
              onClick={handleCloseSareeModal}
              className="position-absolute border-0 rounded-circle text-white d-flex align-items-center justify-content-center"
              style={{ 
                top: '15px', 
                right: '15px', 
                width: '36px', 
                height: '36px', 
                background: 'rgba(255, 215, 0, 0.25)', 
                border: '1px solid #FFD700',
                cursor: 'pointer',
                zIndex: 10
              }}
              aria-label="Close modal"
            >
              <span style={{ fontSize: '20px', lineHeight: 1 }}>&times;</span>
            </button>

            <div className="row no-gutters align-items-center">
              {/* Modal Image Column */}
              <div className="col-md-5 d-none d-md-block position-relative">
                <img 
                  src="/images/sarees-coming-soon.jpg" 
                  alt="Pure Silk Sarees Coming Soon" 
                  className="w-100 h-100" 
                  style={{ objectFit: 'cover', minHeight: '440px', borderRight: '1.5px solid rgba(255,215,0,0.3)' }}
                />
                <div className="position-absolute" style={{ top: '20px', left: '20px', background: 'rgba(10, 4, 4, 0.85)', border: '1px solid #FFD700', borderRadius: '20px', padding: '4px 12px', color: '#FFD700', fontSize: '11px', fontWeight: '800' }}>
                  🥻 Festive 2026 Collection
                </div>
              </div>

              {/* Modal Content Column */}
              <div className="col-md-7 p-4 p-lg-5 text-left">
                <span className="badge px-3 py-2 mb-2" style={{ background: 'rgba(255, 215, 0, 0.15)', color: '#FFD700', border: '1px solid #FFD700', borderRadius: '20px', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: '800' }}>
                  New Category Announcement
                </span>

                <h3 className="text-white font-weight-bold mb-2" style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', lineHeight: '1.2' }}>
                  Pure Silk Sarees <span style={{ color: '#FFD700' }}>Coming Soon</span>
                </h3>

                <p style={{ color: '#F3E5AB', fontSize: '14px', lineHeight: '1.6' }} className="mb-3">
                  Handcrafted Kanchipuram Pattu &amp; Banarasi Brocade silks arriving soon at Lakvena! Designed to complement your 1-Gram Gold Jewellery with pure zari borders &amp; royal drapes.
                </p>

                {/* Saree Types Grid */}
                <div className="row mb-3">
                  <div className="col-6 mb-2">
                    <div className="p-2 text-center" style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <small className="d-block font-weight-bold" style={{ color: '#FFD700', fontSize: '12px' }}>🧵 Kanchipuram</small>
                      <span style={{ fontSize: '10px', color: '#DDD' }}>Bridal Silks</span>
                    </div>
                  </div>
                  <div className="col-6 mb-2">
                    <div className="p-2 text-center" style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', border: '1px solid rgba(255,215,0,0.2)' }}>
                      <small className="d-block font-weight-bold" style={{ color: '#FFD700', fontSize: '12px' }}>👑 Banarasi Zari</small>
                      <span style={{ fontSize: '10px', color: '#DDD' }}>Heritage Weaves</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-column gap-2 mt-3">
                  <a 
                    href="https://api.whatsapp.com/send?phone=918500033085&text=Hello%20Lakvena!%20Please%20notify%20me%20when%20your%20Pure%20Silk%20Saree%20Collection%20launches." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-success font-weight-bold py-2 px-3 rounded-pill shadow-lg d-flex align-items-center justify-content-center mb-2"
                    style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '13px' }}
                  >
                    <span className="icon-phone mr-2" style={{ fontSize: '16px' }}></span> Get Early Alert on WhatsApp
                  </a>
                  <button 
                    onClick={handleCloseSareeModal}
                    className="btn btn-outline-warning font-weight-bold py-2 px-3 rounded-pill"
                    style={{ color: '#FFD700', borderColor: '#FFD700', fontSize: '13px' }}
                  >
                    Explore Jewellery Store
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
