import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
  const [isActiveCard, setIsActiveCard] = useState(false);

  const handleCardClick = (e) => {
    // Toggle active overlay on touch/click for mobile view
    if (window.innerWidth < 992) {
      // If clicking button inside, allow navigation/action
      if (e.target.closest('.btn-card-action')) {
        return;
      }
      setIsActiveCard(!isActiveCard);
    }
  };

  const whatsappText = encodeURIComponent(`Hello Lakvena Collections, I am interested in the ${product.name}.`);
  const whatsappUrl = `https://wa.me/917995691819?text=${whatsappText}`;

  return (
    <div className="col-6 col-sm-6 col-md-4 col-lg-3 ftco-animate fadeInUp ftco-animated">
      <div className={`product ${isActiveCard ? 'active-card' : ''}`} onClick={handleCardClick}>
        <div className="img-prod position-relative overflow-hidden">
          <Link to={`/product/${product.id}`}>
            <img className="img-fluid" src={product.image} alt={product.name} />
          </Link>
          {product.badge && (
            <span className={`status badge-${product.badgeType || 'primary'}`}>{product.badge}</span>
          )}
          <div className="overlay"></div>

          {/* Action Overlay: View Details & Enquire on WhatsApp */}
          <div className="product-card-actions">
            <Link to={`/product/${product.id}`} className="btn-card-action btn-card-details">
              <span className="icon-eye mr-1"></span> View Details
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-card-action btn-card-whatsapp">
              <span className="icon-phone mr-1"></span> Enquire on WhatsApp
            </a>
          </div>
        </div>

        <div className="text py-2 px-3">
          <h3>
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="pricing-row d-flex align-items-center justify-content-between">
            <span className="price-badge">{product.badgeLabel || 'Premium Collection'}</span>
            <div className="rating-stars">
              {[...Array(product.rating || 5)].map((_, i) => (
                <span key={i} className="ion-ios-star text-warning" style={{ fontSize: '11px' }}></span>
              ))}
            </div>
          </div>
          <div className="price-tag mt-1">
            <span className="font-weight-bold" style={{ color: '#7A0016', fontSize: '15px' }}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-muted ml-2 text-decoration-line-through" style={{ fontSize: '12px', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
