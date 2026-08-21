import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/product/ProductCard';

export const ProductSinglePage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = productsData.find(p => p.id === parseInt(id)) || productsData[0];
  const [selectedImg, setSelectedImg] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImg(product.gallery ? product.gallery[0] : product.image);
    }
  }, [id, product]);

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

  const whatsappText = `Hello Lakvena Collections! 👋\n\nI am interested in inquiring about this item:\n\n✨ *${product.name}*\n🏷️ Category: ${product.categoryName || '24ct Gold Finish'}\n\n🖼️ *Item Image:* ${fullImgUrl}\n🔗 *Product Page:* ${fullProdUrl}\n\nPlease share price, availability & ordering process. Thank you!`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=918500033085&text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="product-single-page py-5 bg-light">
      <div className="container">
        <div className="row mb-5 bg-white p-4 rounded-lg shadow-sm" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
          {/* Left Column: Amazon Multi-Image Gallery */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="main-image-preview mb-3 text-center p-2 rounded" style={{ background: '#fdfbf7', border: '1px solid rgba(0,0,0,0.08)' }}>
              <img src={activeImage} alt={product.name} className="img-fluid rounded" style={{ maxHeight: '420px', objectFit: 'contain', width: '100%' }} />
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
            <span className="badge badge-pill badge-warning text-dark font-weight-bold px-3 py-2 mb-2" style={{ backgroundColor: '#F3E5AB' }}>
              {product.categoryName || 'Lakvena Signature'}
            </span>
            <h2 className="font-weight-bold mb-2" style={{ color: '#7A0016' }}>{product.name}</h2>

            <div className="d-flex align-items-center mb-3">
              <div className="rating-stars mr-2">
                {[...Array(product.rating || 5)].map((_, i) => (
                  <span key={i} className="ion-ios-star text-warning"></span>
                ))}
              </div>
              <span className="text-muted small">(4.9/5 Rating from 120+ Verified Buyers)</span>
            </div>

            <p className="text-muted mb-4" style={{ fontSize: '14.5px', lineHeight: '1.7' }}>
              {product.description}
            </p>

            {/* Specifications Table */}
            <div className="specs-table mb-4 p-3 rounded" style={{ background: '#FAF6EE', border: '1px solid rgba(212,175,55,0.3)' }}>
              <h5 className="font-weight-bold mb-2" style={{ color: '#5E0011', fontSize: '15px' }}>Product Specifications</h5>
              <div className="row small text-dark">
                <div className="col-6 mb-1"><strong>Fabric:</strong> {product.fabric || 'Pure Mulberry Silk'}</div>
                <div className="col-6 mb-1"><strong>Zari Work:</strong> {product.zari || 'Gold Zari Weave'}</div>
                <div className="col-6 mb-1"><strong>Length:</strong> {product.length || '6.3m (With Blouse)'}</div>
                <div className="col-6 mb-1"><strong>Care:</strong> {product.care || 'Dry Clean Only'}</div>
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="d-flex align-items-center mb-4" style={{ gap: '12px' }}>
              <div className="input-group" style={{ width: '130px' }}>
                <div className="input-group-prepend">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="btn btn-outline-secondary btn-sm">-</button>
                </div>
                <input type="text" className="form-control text-center form-control-sm font-weight-bold" value={quantity} readOnly />
                <div className="input-group-append">
                  <button onClick={() => setQuantity(quantity + 1)} className="btn btn-outline-secondary btn-sm">+</button>
                </div>
              </div>

              <button onClick={handleAddToCart} className="btn btn-primary px-4 py-2 font-weight-bold rounded-pill">
                {isAdded ? '✓ Added to Cart!' : 'Add to Shopping Cart'}
              </button>
            </div>

            {/* WhatsApp Order Button */}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success btn-block py-3 font-weight-bold rounded-pill text-white shadow-sm" style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '16px' }}>
              <span className="icon-phone mr-2"></span> Direct Enquiry / Order on WhatsApp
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
