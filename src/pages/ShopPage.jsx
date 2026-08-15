import React, { useState } from 'react';
import { productsData } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Collections' },
    { id: 'kanchipuram', name: 'Kanchipuram Silk' },
    { id: 'banarasi', name: 'Banarasi Silk' },
    { id: 'organza', name: 'Organza Silk' },
    { id: 'partywear', name: 'Party Wear Sarees' },
    { id: 'jewellery', name: '1-Gram Gold Jewellery' }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? productsData
    : productsData.filter(p => p.category === selectedCategory);

  return (
    <div className="shop-page-content py-4 bg-light">
      <div className="container">
        {/* Luxury Main Heading Block */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-10 text-center">
            <span className="shop-sub-tagline mb-2 d-inline-block">LAKVENA COLLECTIONS</span>
            <h2 className="shop-main-heading mb-2">Exquisite Saree &amp; Jewellery Collections</h2>
            <p className="shop-heading-subtitle text-muted">
              Elegance Woven with Tradition — Discover pure Kanchipuram silk sarees and 1-gram gold jewellery.
            </p>
          </div>
        </div>

        {/* Top Horizontal Scrollable Category Filter Pills */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-row overflow-auto py-2 px-1 category-pill-scroll" style={{ whiteSpace: 'nowrap', gap: '8px' }}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 py-2 ${selectedCategory === cat.id ? 'btn-primary' : 'btn-outline-secondary bg-white'}`}
                  style={{ fontSize: '13px', borderWidth: '1.5px' }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-per-row Catalog Grid */}
        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No products found in this category.</h4>
              <button onClick={() => setSelectedCategory('all')} className="btn btn-primary rounded-pill mt-3">
                View All Collections
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
