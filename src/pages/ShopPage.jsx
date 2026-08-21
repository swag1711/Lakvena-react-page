import React, { useState, useMemo, useEffect } from 'react';
import { productsData } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(() => {
    return sessionStorage.getItem('lakvena_react_shop_cat') || 'all';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(() => {
    const saved = sessionStorage.getItem('lakvena_react_shop_page');
    return saved ? parseInt(saved, 10) : 1;
  });
  const ITEMS_PER_PAGE = 12;

  const categories = [
    { id: 'all', name: 'All Collections', count: productsData.length },
    { id: 'jhumka', name: 'Temple Jhumkas', tag: 'jhumka' },
    { id: 'haram', name: 'Harams & Necklaces', tag: 'haram' },
    { id: 'choker', name: 'Choker Sets', tag: 'choker' },
    { id: 'chandbali', name: 'Chandbalis & Drops', tag: 'chandbali' },
    { id: 'bangles', name: 'Bangles & Bracelets', tag: 'bangles' },
    { id: 'sarees', name: 'Silk & Organza Sarees', tag: 'saree' }
  ];

  // Save state to sessionStorage
  useEffect(() => {
    sessionStorage.setItem('lakvena_react_shop_cat', selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    sessionStorage.setItem('lakvena_react_shop_page', currentPage);
  }, [currentPage]);

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // 1. Category Filter
    if (selectedCategory !== 'all') {
      const cat = categories.find(c => c.id === selectedCategory);
      if (cat && cat.tag) {
        result = result.filter(p => {
          const matchCat = p.category && p.category.toLowerCase().includes(cat.tag);
          const matchName = p.name && p.name.toLowerCase().includes(cat.tag);
          const matchBadge = p.badgeLabel && p.badgeLabel.toLowerCase().includes(cat.tag);
          return matchCat || matchName || matchBadge;
        });
      }
    }

    // 2. Keyword Search Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.categoryName && p.categoryName.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.badgeLabel && p.badgeLabel.toLowerCase().includes(q))
      );
    }

    // 3. Sorting
    if (sortBy === 'featured') {
      const topOrder = [27, 28, 37, 33, 14, 30, 29, 31, 32, 39, 34, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 1, 2, 3, 4, 5, 6];
      result.sort((a, b) => {
        const idxA = topOrder.indexOf(a.id);
        const idxB = topOrder.indexOf(b.id);
        return (idxA !== -1 ? idxA : 999) - (idxB !== -1 ? idxB : 999);
      });
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.id - a.id);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Paginated Slice
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  return (
    <div className="shop-page-content py-2 py-md-3 bg-light">
      <div className="container">
        {/* Category Pills Strip */}
        <div className="row mb-2">
          <div className="col-12">
            <div className="d-flex flex-row overflow-auto py-1 px-1 category-pill-scroll" style={{ whiteSpace: 'nowrap', gap: '8px' }}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`btn btn-sm rounded-pill font-weight-bold px-3 py-2 transition-all ${selectedCategory === cat.id ? 'btn-primary shadow-sm' : 'btn-outline-dark bg-white'}`}
                  style={{ 
                    fontSize: '13px', 
                    borderWidth: '1.5px',
                    backgroundColor: selectedCategory === cat.id ? '#7A0016' : '#ffffff',
                    borderColor: selectedCategory === cat.id ? '#7A0016' : '#d4af37',
                    color: selectedCategory === cat.id ? '#ffffff' : '#4A000E'
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* E-Commerce Search & Filter Control Bar */}
        <div className="row mb-3 align-items-center bg-white p-2 p-md-3 rounded-lg shadow-sm mx-0" style={{ border: '1px solid rgba(212,175,55,0.3)' }}>
          {/* Live Search Box */}
          <div className="col-md-6 mb-2 mb-md-0">
            <div className="input-group">
              <div className="input-group-prepend">
                <span className="input-group-text bg-white border-right-0 text-muted">
                  <i className="icon-search"></i>
                </span>
              </div>
              <input
                type="text"
                className="form-control border-left-0 pl-0"
                placeholder="Search jhumkas, harams, chokers, silk sarees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ boxShadow: 'none' }}
              />
              {searchQuery && (
                <div className="input-group-append">
                  <button onClick={() => setSearchQuery('')} className="btn btn-outline-secondary btn-sm" type="button">
                    <i className="icon-close"></i>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results Count & Sorting Selector */}
          <div className="col-md-6 d-flex align-items-center justify-content-md-end justify-content-between" style={{ gap: '12px' }}>
            <span className="text-muted small font-weight-bold">
              Showing <span style={{ color: '#7A0016' }}>{paginatedProducts.length}</span> of <span style={{ color: '#7A0016' }}>{filteredProducts.length}</span> Creations (Page {currentPage} of {totalPages || 1})
            </span>

            <div className="d-flex align-items-center">
              <label className="small text-muted font-weight-bold mb-0 mr-2" style={{ whiteSpace: 'nowrap' }}>Sort By:</label>
              <select
                className="custom-select custom-select-sm font-weight-bold"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: '150px', borderColor: '#d4af37', color: '#7A0016' }}
              >
                <option value="featured">Featured First</option>
                <option value="newest">New Arrivals</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name (A to Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* E-Commerce Product Catalog Grid */}
        <div className="row">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-12 text-center py-4 bg-white rounded-lg shadow-sm my-2" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <span className="icon-search text-muted d-block mb-2" style={{ fontSize: '36px', color: '#7A0016' }}></span>
              <h5 className="font-weight-bold mb-1" style={{ color: '#7A0016' }}>No Products Found</h5>
              <p className="text-muted mb-3 small">No creations matched your active search filters or selected category.</p>
              <button onClick={handleResetFilters} className="btn btn-primary px-3 py-1.5 rounded-pill font-weight-bold small" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Pagination Bar */}
        {totalPages > 1 && (
          <div className="row mt-3 mb-2">
            <div className="col text-center">
              <div className="block-27 d-flex justify-content-center">
                <ul className="d-flex align-items-center list-unstyled mb-0" style={{ gap: '8px' }}>
                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`btn btn-sm rounded-circle font-weight-bold ${currentPage === 1 ? 'btn-light text-muted' : 'btn-outline-dark'}`}
                      style={{ width: '42px', height: '42px' }}
                      title="Previous Page"
                    >
                      &lt;
                    </button>
                  </li>

                  {[...Array(totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <li key={pageNum}>
                        <button
                          onClick={() => handlePageChange(pageNum)}
                          className={`btn btn-sm rounded-circle font-weight-bold ${currentPage === pageNum ? 'text-white shadow-sm' : 'btn-outline-dark bg-white'}`}
                          style={{
                            width: '42px',
                            height: '42px',
                            backgroundColor: currentPage === pageNum ? '#7A0016' : '#ffffff',
                            borderColor: currentPage === pageNum ? '#7A0016' : '#d4af37',
                            color: currentPage === pageNum ? '#ffffff' : '#7A0016'
                          }}
                        >
                          {pageNum}
                        </button>
                      </li>
                    );
                  })}

                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`btn btn-sm rounded-circle font-weight-bold ${currentPage === totalPages ? 'btn-light text-muted' : 'btn-outline-dark'}`}
                      style={{ width: '42px', height: '42px' }}
                      title="Next Page"
                    >
                      &gt;
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
