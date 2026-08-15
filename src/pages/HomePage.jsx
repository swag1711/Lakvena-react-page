import React from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const HomePage = () => {
  const bestSellers = productsData.slice(0, 4);

  return (
    <div className="home-page-content">
      {/* ================= HERO SECTION ================= */}
      <section id="home-section" className="hero js-fullheight position-relative overflow-hidden">
        <div className="home-slider owl-carousel d-block">
          <div className="slider-item js-fullheight d-flex align-items-center" style={{ backgroundImage: 'url(/images/L-bg1.png)', backgroundSize: 'cover', backgroundPosition: 'center center', minHeight: '90vh' }}>
            <div className="overlay" style={{ background: 'linear-gradient(135deg, rgba(10,4,4,0.75) 0%, rgba(60,10,20,0.85) 100%)' }}></div>
            <div className="container">
              <div className="row slider-text justify-content-center align-items-center" data-scrollax-parent="true">
                <div className="col-md-12 ftco-animate text-center">
                  {/* Elevated Rotating Emblem Logo */}
                  <div className="hero-graphic mb-3" style={{ margin: '-40px auto 0 auto', transform: 'translateY(-20px)' }}>
                    <img
                      src="/images/L-logo.png"
                      alt="Lakvena Logo Emblem"
                      style={{ width: '130px', height: '130px', borderRadius: '50%', border: '4px solid #FFD700', boxShadow: '0 0 30px rgba(255,215,0,0.4)', objectFit: 'cover' }}
                    />
                  </div>

                  <span className="subheading text-warning font-weight-bold" style={{ letterSpacing: '3px', textTransform: 'uppercase' }}>
                    Elegance Woven with Tradition
                  </span>
                  <h1 className="mb-3 text-white font-weight-bold" style={{ fontSize: '42px', textShadow: '0 4px 15px rgba(0,0,0,0.8)' }}>
                    Where Tradition Meets Elegance
                  </h1>
                  <p className="lead text-white-50 mx-auto mb-4" style={{ maxWidth: '680px', fontSize: '16px' }}>
                    Discover premium sarees and thoughtfully curated fashion collections designed to celebrate every special moment.
                  </p>
                  <p>
                    <Link to="/shop" className="btn btn-primary py-3 px-5 rounded-pill font-weight-bold shadow-lg" style={{ fontSize: '15px' }}>
                      Explore Collection <i className="icon-arrow-right ml-2"></i>
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WELCOME SECTION ================= */}
      <section className="ftco-section bg-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="img-about p-2 position-relative" style={{ border: '2px solid rgba(212,175,55,0.3)', borderRadius: '20px' }}>
                <img src="/images/L-about1.png" alt="Welcome to Lakvena" className="img-fluid rounded" style={{ width: '100%', maxHeight: '450px', objectFit: 'contain', background: '#fdfbf7' }} />
              </div>
            </div>

            <div className="col-md-6 pl-md-5">
              <div className="heading-section">
                <span className="shop-sub-tagline mb-2 d-inline-block">Curated Fashion Collections</span>
                <h2 className="mb-3" style={{ color: '#7A0016', fontWeight: '800', fontSize: '32px' }}>
                  Welcome to Lakvena Collections
                </h2>
                <p style={{ fontSize: '15px', lineHeight: '1.8', color: '#444' }}>
                  Lakvena Collections is a premium fashion destination offering timeless sarees and carefully curated collections that blend traditional elegance with modern style. We are committed to quality, craftsmanship, and creating beautiful experiences for every celebration.
                </p>

                <div className="mt-4 welcome-action-btns">
                  <Link to="/about" className="btn btn-black font-weight-bold btn-welcome-action">
                    Read Our Story <i className="icon-arrow-right ml-1"></i>
                  </Link>
                  <Link to="/shop" className="btn btn-primary font-weight-bold btn-welcome-action">
                    Explore Shop <i className="icon-shopping_cart ml-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BEST SELLERS 4-IN-A-ROW ================= */}
      <section className="ftco-section bg-light py-5">
        <div className="container">
          <div className="row justify-content-center mb-4 text-center">
            <div className="col-md-10 heading-section">
              <span className="subheading">Our Signature Collection</span>
              <h2 className="mb-2">Best Sellers</h2>
              <p className="text-muted">
                Discover our most loved sarees and one gram gold jewellery, handpicked for weddings, festivals and every special occasion.
              </p>
            </div>
          </div>

          <div className="row">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= COLLECTION SHOWCASE SECTION ================= */}
      <section className="ftco-section ftco-choose py-5 bg-light">
        <div className="container">
          {/* Row 1: Premium Saree Collection */}
          <div className="row mb-5 align-items-center" style={{ background: '#ffffff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(139, 0, 0, 0.08)', border: '1px solid rgba(139, 0, 0, 0.12)' }}>
            <div className="col-md-7 p-0 d-flex align-items-center justify-content-center" style={{ background: '#fdfbf7' }}>
              <img src="/images/L-about1.png" alt="Premium Saree Collection" className="img-fluid w-100" style={{ objectFit: 'contain', maxHeight: '440px' }} />
            </div>
            <div className="col-md-5 p-4 p-md-5">
              <div className="text">
                <span className="shop-sub-tagline mb-2 d-inline-block">Handcrafted Heritage</span>
                <h2 className="mb-3" style={{ color: '#8B0000', fontWeight: '800', fontSize: '26px' }}>
                  Premium Saree Collection
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#555' }}>
                  Explore our exclusive collection of Kanchipuram Silk, Banarasi, Organza, Cotton, Designer and Party Wear Sarees, specially selected for weddings, festivals and celebrations.
                </p>
                <p className="mt-4 mb-0">
                  <Link to="/shop" className="btn btn-black py-3 px-4 font-weight-bold" style={{ borderRadius: '25px' }}>
                    Explore Sarees <i className="icon-arrow-right ml-1"></i>
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: One Gram Gold Jewellery */}
          <div className="row align-items-center" style={{ background: '#ffffff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(139, 0, 0, 0.08)', border: '1px solid rgba(139, 0, 0, 0.12)' }}>
            <div className="col-md-7 order-md-last p-0 d-flex align-items-center justify-content-center" style={{ background: '#fdfbf7' }}>
              <img src="/images/L-bg1.png" alt="One Gram Gold Jewellery" className="img-fluid w-100" style={{ objectFit: 'contain', maxHeight: '440px' }} />
            </div>
            <div className="col-md-5 p-4 p-md-5">
              <div className="text text-2">
                <span className="shop-sub-tagline mb-2 d-inline-block">24ct Gold Finish</span>
                <h2 className="mb-3" style={{ color: '#8B0000', fontWeight: '800', fontSize: '26px' }}>
                  One Gram Gold Jewellery
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#555' }}>
                  Complete your traditional look with our premium one gram gold jewellery collection including necklaces, bangles, earrings, harams, bridal sets and elegant accessories.
                </p>
                <p className="mt-4 mb-0">
                  <Link to="/shop" className="btn btn-primary py-3 px-4 font-weight-bold" style={{ borderRadius: '25px' }}>
                    Explore Jewellery <i className="icon-arrow-right ml-1"></i>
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
