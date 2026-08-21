import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const HomePage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const bestSellers = [
    productsData.find(p => p.id === 27),
    productsData.find(p => p.id === 28),
    productsData.find(p => p.id === 37),
    productsData.find(p => p.id === 33),
    productsData.find(p => p.id === 14),
    productsData.find(p => p.id === 30),
    productsData.find(p => p.id === 39),
    productsData.find(p => p.id === 32)
  ].filter(Boolean);

  const trendingProducts = [
    productsData.find(p => p.id === 16),
    productsData.find(p => p.id === 11),
    productsData.find(p => p.id === 29),
    productsData.find(p => p.id === 38),
    productsData.find(p => p.id === 34),
    productsData.find(p => p.id === 10),
    productsData.find(p => p.id === 12),
    productsData.find(p => p.id === 36)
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
                    Where Tradition Meets Elegance
                  </h1>
                  <p className="lead text-white-50 mx-auto mb-4" style={{ maxWidth: '640px', fontSize: 'clamp(13px, 3.8vw, 16px)', lineHeight: 1.5 }}>
                    Discover 24ct finish 1-gram gold harams, antique jhumkas, CZ chandbalis, and handpicked silk sarees.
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
                  Welcome to Lakvena Collections
                </h2>
                <p className="mb-2" style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#444' }}>
                  <strong>Lakvena Collections</strong> is a premium fashion destination offering timeless jewellerys and carefully curated collections that blend traditional elegance with modern style. We are committed to quality, craftsmanship, and creating beautiful experiences for every celebration.
                </p>
                <p className="mb-4" style={{ fontSize: '14px', lineHeight: '1.7', color: '#666' }}>
                  Discover our handpicked Kanchipuram silks, Banarasi weaves, organza creations, and exquisite 1-gram gold jewellery sets tailored to make every occasion memorable.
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
                        Carefully selected jewellerys &amp; 1-gram gold jewellery with authentic finishing.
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
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Shop By Category</h2>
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
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Best Seller Creations</h2>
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
              <h2 className="mb-2" style={{ color: '#7A0016', fontWeight: '800' }}>Trending &amp; New Arrivals</h2>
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
      </section>
    </div>
  );
};
