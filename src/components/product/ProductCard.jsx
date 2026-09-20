import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const siteOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const fullImgUrl = product.image ? (product.image.startsWith('http') ? product.image : `${siteOrigin}/${product.image.replace(/^\//, '')}`) : '';
  const fullProdUrl = `${siteOrigin}/product/${product.id}`;

  const whatsappText = `Hello Lakvena Collections! 👋\n\nI am interested in inquiring about this item:\n\n✨ *${product.name}*\n🏷️ Category: ${product.category || '24ct Gold Finish'}\n\n🖼️ *Item Image:* ${fullImgUrl}\n🔗 *Product Page:* ${fullProdUrl}\n\nPlease share price, availability & delivery details. Thank you!`;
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
    <div className="col-6 col-sm-6 col-md-4 col-lg-3 mb-4 px-2 ftco-animate fadeInUp ftco-animated">
      <div 
        className="product-card-luxury h-100 bg-white rounded-lg overflow-hidden d-flex flex-column"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ 
          border: isHovered ? '1.5px solid #FFD700' : '1px solid rgba(212,175,55,0.25)', 
          transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
          boxShadow: isHovered ? '0 12px 30px rgba(122,0,22,0.15)' : '0 2px 10px rgba(0,0,0,0.04)',
          transition: 'all 0.3s ease' 
        }}
      >
        {/* Crisp Product Image Container */}
        <div className="img-prod position-relative" style={{ background: 'linear-gradient(135deg, #FBF8F1 0%, #F1E5CF 50%, #E9DAC0 100%)', height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px', borderBottom: '1.5px solid #D4AF37' }}>
          <Link to={`/product/${product.id}`} className="w-100 h-100 d-flex align-items-center justify-content-center">
            <img 
              className="img-fluid rounded" 
              src={product.image} 
              alt={product.name}
              style={{ 
                maxHeight: '100%', 
                maxWidth: '100%',
                objectFit: 'contain', 
                backgroundColor: '#FFFFFF',
                padding: '6px',
                border: isHovered ? '1.5px solid #FFD700' : '1.5px solid rgba(212,175,55,0.45)',
                boxShadow: isHovered ? '0 8px 22px rgba(122, 0, 22, 0.2), 0 0 15px rgba(255, 215, 0, 0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
                transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                transition: 'all 0.4s ease' 
              }}
            />
          </Link>

          {/* Badge Tag */}
          {product.badge && (
            <span 
              className={`position-absolute top-0 left-0 m-2 badge badge-${product.badgeType || 'primary'} px-2 py-1 font-weight-bold shadow-sm`}
              style={{ fontSize: '10px', borderRadius: '4px', zIndex: 2 }}
            >
              {product.badge}
            </span>
          )}

          {/* Quick Add to Bag Floating Icon */}
          <button
            onClick={handleQuickAdd}
            className={`btn btn-sm btn-quick-add position-absolute top-0 right-0 m-2 rounded-circle shadow-sm ${isAdded ? 'btn-success' : 'btn-light'}`}
            style={{ zIndex: 3, width: '34px', height: '34px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0,0,0,0.1)' }}
            title={isAdded ? 'Added to Bag!' : 'Add to Shopping Bag'}
          >
            <span className={isAdded ? 'icon-check text-white' : 'icon-shopping_bag text-dark'} style={{ fontSize: '14px' }}></span>
          </button>
        </div>

        {/* Text & Actions Section */}
        <div className="text p-2 p-md-3 d-flex flex-column flex-grow-1 justify-content-between text-center">
          <div>
            <h6 className="font-weight-bold mb-2 text-truncate-2" style={{ color: '#7A0016', fontSize: '13px', lineHeight: '1.35', minHeight: '35px', margin: 0 }}>
              <Link to={`/product/${product.id}`} className="text-reset text-decoration-none">{product.name}</Link>
            </h6>
          </div>

          <div>
            {/* Rating & Tag */}
            <div className="d-flex align-items-center justify-content-between my-2 pt-1 border-top">
              <span className="badge badge-pill text-dark font-weight-semibold" style={{ fontSize: '10px', background: '#F7EDD4' }}>
                {product.badgeLabel || '24ct Gold Finish'}
              </span>
              <div className="rating-stars">
                {[...Array(product.rating || 5)].map((_, i) => (
                  <span key={i} className="ion-ios-star text-warning" style={{ fontSize: '10px' }}></span>
                ))}
              </div>
            </div>

            {/* Mobile-Friendly Action Buttons Row */}
            <div className="d-flex flex-column mt-2" style={{ gap: '4px' }}>
              <Link to={`/product/${product.id}`} className="btn btn-sm font-weight-bold py-1 px-2 rounded-pill text-white text-truncate text-center" style={{ backgroundColor: '#5E0011', borderColor: '#5E0011', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'center' }}>
                View Details
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={handleWhatsAppClick} className="btn btn-sm btn-success font-weight-bold py-1 px-2 rounded-pill text-white text-truncate text-center" style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'center' }}>
                <span className="icon-phone mr-1"></span> WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
