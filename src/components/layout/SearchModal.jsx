import React from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import { productsData } from '../../data/products';

export const SearchModal = () => {
  const { isSearchOpen, closeSearch, searchQuery, setSearchQuery } = useSearch();

  if (!isSearchOpen) return null;

  const searchResults = searchQuery.trim()
    ? productsData.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="search-modal-overlay position-fixed w-100 h-100" style={{ top: 0, left: 0, zIndex: 9999, background: 'rgba(10,4,4,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 bg-white p-4 rounded-lg shadow-lg">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="font-weight-bold mb-0" style={{ color: '#7A0016' }}>
                <span className="icon-search mr-2"></span> Instant Search Collections
              </h5>
              <button onClick={closeSearch} className="btn btn-sm btn-outline-danger rounded-circle">✕</button>
            </div>

            <div className="input-group mb-4">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Search Kanchipuram sarees, jewellery, organza..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>

            {/* Live Search Results */}
            <div className="search-results-list" style={{ maxHeight: '350px', overflowY: 'auto' }}>
              {searchResults.length > 0 ? (
                searchResults.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={closeSearch}
                    className="d-flex align-items-center p-2 mb-2 text-decoration-none border-bottom rounded search-result-item"
                  >
                    <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'contain', background: '#fdfbf7', borderRadius: '4px' }} className="mr-3" />
                    <div>
                      <h6 className="mb-0 font-weight-bold" style={{ color: '#7A0016', fontSize: '14px' }}>{product.name}</h6>
                      <small className="text-muted">{product.categoryName}</small>
                    </div>
                    <span className="ml-auto font-weight-bold" style={{ color: '#7A0016' }}>₹{product.price.toLocaleString()}</span>
                  </Link>
                ))
              ) : searchQuery.trim() ? (
                <div className="text-center text-muted py-4">No matching sarees or jewellery found.</div>
              ) : (
                <div className="text-center text-muted py-4">Type a search term above to discover products.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
