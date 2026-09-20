import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/product/ProductCard';

export const ProductSinglePage = () => {
  const { id: paramId } = useParams();
  const queryId = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('id') : null;
  const activeId = paramId || queryId || '1';

  const { addToCart } = useCart();
  
  const product = productsData.find(p => p.id === parseInt(activeId, 10)) || productsData.find(p => p.id.toString() === activeId.toString()) || productsData[0];
  const [selectedImg, setSelectedImg] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImg(product.gallery ? product.gallery[0] : product.image);
    }
  }, [activeId, product]);

  const activeImage = selectedImg || (product ? (product.gallery ? product.gallery[0] : product.image) : '');
  const galleryList = product.gallery || [product.image];
  const relatedProducts = productsData.filter(p => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const siteOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const fullImgUrl = activeImage ? (activeImage.startsWith('http') ? activeImage : `${siteOrigin}/${activeImage.replace(/^\//, '')}`) : '';
  const fullProdUrl = typeof window !== 'undefined' ? window.location.href : `${siteOrigin}/product/${product.id}`;

  const whatsappText = `Hello Lakvena Collections! 👋\n\nI am interested in inquiring about this item:\n\n✨ *${product.name}*\n🆔 Code: LAK-JHK-${product.id.toString().padStart(3, '0')}\n🏷️ Category: ${product.categoryName || '24ct Gold Finish'}\n📦 Availability: Limited Stock\n🚚 Shipping: Free Express Shipping\n\n🖼️ *Item Image:* ${fullImgUrl}\n🔗 *Product Link:* ${fullProdUrl}\n\nPlease share availability & order details. Thank you!`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=918500033085&text=${encodeURIComponent(whatsappText)}`;

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_inquiry', {
          event_category: 'WhatsApp Contact',
          event_label: product.name,
          product_name: product.name,
          product_url: fullProdUrl,
          category: product.categoryName || 'Jewellery'
        });
      } else if (window.dataLayer) {
        window.dataLayer.push({
          event: 'whatsapp_inquiry',
          product_name: product.name,
          product_url: fullProdUrl,
          category: product.categoryName || 'Jewellery'
        });
      }
    }
  };

  return (
    <div className="product-single-page py-5 bg-light">
      <div className="container">
        <div className="row mb-5 bg-white p-4 rounded-lg shadow-sm" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
          {/* Left Column: Amazon Multi-Image Gallery */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="main-image-preview mb-3 text-center p-2 rounded position-relative" style={{ background: '#fdfbf7', border: '1px solid rgba(0,0,0,0.08)' }}>
              <img src={activeImage} alt={product.name} className="img-fluid rounded" style={{ maxHeight: '420px', objectFit: 'contain', width: '100%' }} />
              <span className="badge badge-success position-absolute top-0 right-0 m-3 px-3 py-2 font-weight-bold" style={{ backgroundColor: '#0B6623' }}>In Stock</span>
            </div>

            {/* Gallery Thumbnail Strip */}
            <div className="d-flex flex-row justify-content-center" style={{ gap: '10px' }}>
              {galleryList.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImg(img)}
                  className={`thumbnail-box cursor-pointer p-1 rounded ${activeImage === img ? 'border-primary shadow-sm' : ''}`}
                  style={{ width: '70px', height: '70px', border: activeImage === img ? '2px solid #7A0016' : '1px solid #ddd', cursor: 'pointer', background: '#fdfbf7' }}
                >
                  <img src={img} alt={`Angle ${idx + 1}`} className="img-fluid w-100 h-100" style={{ objectFit: 'cover', borderRadius: '4px' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="col-md-6 pl-md-4">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="badge badge-pill badge-warning text-dark font-weight-bold px-3 py-2" style={{ backgroundColor: '#F3E5AB' }}>
                {product.categoryName || 'Lakvena Signature'}
              </span>
              <span className="small text-muted font-weight-bold">Code: LAK-JHK-{product.id.toString().padStart(3, '0')}</span>
            </div>

            <h2 className="font-weight-bold mb-2" style={{ color: '#7A0016' }}>{product.name}</h2>

            <div className="d-flex align-items-center mb-3">
              <div className="rating-stars mr-2">
                {[...Array(product.rating || 5)].map((_, i) => (
                  <span key={i} className="ion-ios-star text-warning"></span>
                ))}
              </div>
              <span className="text-muted small">(4.9/5 Rating from 120+ Verified Buyers)</span>
            </div>

            <div className="pricing-box mb-3 d-flex align-items-baseline" style={{ gap: '12px' }}>
              <span className="h3 font-weight-bold text-danger mb-0" style={{ color: '#7A0016' }}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-muted text-decoration-line-through small" style={{ textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
              )}
              <span className="badge badge-pill badge-success font-weight-bold px-2 py-1" style={{ backgroundColor: '#0B6623' }}>24ct Micro Gold Finish</span>
            </div>

            <p className="text-dark mb-4" style={{ fontSize: '15px', lineHeight: '1.7' }}>
              {product.description}
            </p>

            {/* Specifications & Delivery Table */}
            <div className="specs-table mb-4 p-3 rounded" style={{ background: '#FAF6EE', border: '1px solid rgba(212,175,55,0.3)' }}>
              <h5 className="font-weight-bold mb-2" style={{ color: '#5E0011', fontSize: '15px' }}>Product &amp; Shipping Specs</h5>
              <div className="row small text-dark">
                <div className="col-6 mb-1"><strong>Product Code:</strong> LAK-JHK-{product.id.toString().padStart(3, '0')}</div>
                <div className="col-6 mb-1"><strong>Category:</strong> {product.categoryName || 'Temple Jewellery'}</div>
                <div className="col-6 mb-1"><strong>Availability:</strong> <span className="text-success font-weight-bold">Limited Stock</span></div>
                <div className="col-6 mb-1"><strong>Shipping:</strong> <span className="text-success font-weight-bold">Free Express Shipping</span></div>
                <div className="col-6 mb-1"><strong>Finish:</strong> {product.fabric || '24ct Micro Gold Finish'}</div>
                <div className="col-6 mb-1"><strong>Stones:</strong> {product.zari || 'AAA Kemp & CZ Stones'}</div>
              </div>
            </div>

            {/* Quantity Selector & Add to Cart Button */}
            <div className="d-flex align-items-center mb-3" style={{ gap: '12px' }}>
              <div className="input-group" style={{ width: '130px' }}>
                <div className="input-group-prepend">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="btn btn-outline-secondary btn-sm">-</button>
                </div>
                <input type="text" className="form-control text-center form-control-sm font-weight-bold" value={quantity} readOnly />
                <div className="input-group-append">
                  <button onClick={() => setQuantity(quantity + 1)} className="btn btn-outline-secondary btn-sm">+</button>
                </div>
              </div>

              <button onClick={handleAddToCart} className="btn btn-primary px-4 py-2 font-weight-bold rounded-pill flex-grow-1">
                {isAdded ? '✓ Added to Cart!' : 'Add to Shopping Cart'}
              </button>
            </div>

            {/* Direct WhatsApp Enquiry Button */}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={handleWhatsAppClick} className="btn btn-success btn-block py-3 font-weight-bold rounded-pill text-white shadow-sm" style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '15.5px' }}>
              <span className="icon-whatsapp mr-2"></span> Direct Enquiry / Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Related Products Grid */}
        <div className="row mt-5">
          <div className="col-12 heading-section text-center mb-4">
            <span className="subheading">You May Also Like</span>
            <h2>Related Collections</h2>
          </div>
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
