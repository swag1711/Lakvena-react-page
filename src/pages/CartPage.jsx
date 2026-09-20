import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  return (
    <div className="cart-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-md-10 text-center heading-section">
            <span className="shop-sub-tagline mb-2 d-inline-block">YOUR SHOPPING BAG</span>
            <h2 className="shop-main-heading mb-2">Shopping Cart</h2>
            <p className="text-muted">Review your selected sarees &amp; jewellery before proceeding to secure checkout.</p>
          </div>
        </div>

        {cartItems.length > 0 ? (
          <div className="row">
            {/* Cart Items Table */}
            <div className="col-md-8 mb-4">
              <div className="cart-list bg-white rounded-lg shadow-sm p-3" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th className="text-center">Quantity</th>
                        <th className="text-right">Total</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map(item => (
                        <tr key={item.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img src={item.image} alt={item.name} className="img-fluid rounded mr-3" style={{ width: '60px', height: '60px', objectFit: 'contain', background: '#fdfbf7' }} />
                              <div>
                                <h6 className="mb-0 font-weight-bold" style={{ color: '#7A0016', fontSize: '14px' }}>{item.name}</h6>
                                <small className="text-muted">{item.category}</small>
                              </div>
                            </div>
                          </td>
                          <td className="font-weight-semibold">₹{item.price.toLocaleString()}</td>
                          <td>
                            <div className="input-group input-group-sm mx-auto" style={{ width: '110px' }}>
                              <div className="input-group-prepend">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="btn btn-outline-secondary">-</button>
                              </div>
                              <input type="text" className="form-control text-center font-weight-bold" value={item.quantity} readOnly />
                              <div className="input-group-append">
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="btn btn-outline-secondary">+</button>
                              </div>
                            </div>
                          </td>
                          <td className="text-right font-weight-bold" style={{ color: '#7A0016' }}>
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </td>
                          <td className="text-center">
                            <button onClick={() => removeFromCart(item.id)} className="btn btn-sm btn-link text-danger p-0" title="Remove item">
                              <span className="icon-close" style={{ fontSize: '18px' }}></span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                  <button onClick={clearCart} className="btn btn-sm btn-outline-danger rounded-pill">
                    Clear Cart
                  </button>
                  <Link to="/shop" className="btn btn-sm btn-outline-secondary rounded-pill">
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>

            {/* Order Summary Box */}
            <div className="col-md-4">
              <div className="bg-white p-4 rounded-lg shadow-sm" style={{ border: '2px solid rgba(212,175,55,0.4)' }}>
                <h5 className="font-weight-bold mb-3" style={{ color: '#5E0011', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>
                  Cart Totals
                </h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-weight-bold">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping (Worldwide)</span>
                  <span className="text-success font-weight-bold">FREE Express</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Taxes / GST</span>
                  <span className="text-muted font-weight-semibold">Included</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <span className="h5 font-weight-bold mb-0">Total</span>
                  <span className="h5 font-weight-bold mb-0" style={{ color: '#7A0016' }}>₹{cartTotal.toLocaleString()}</span>
                </div>

                <Link to="/checkout" className="btn btn-primary btn-block py-3 font-weight-bold rounded-pill shadow-sm" style={{ fontSize: '15px' }}>
                  Proceed to Checkout <i className="icon-arrow-right ml-1"></i>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="row justify-content-center py-5">
            <div className="col-md-6 text-center bg-white p-5 rounded-lg shadow-sm">
              <span className="icon-shopping_cart text-muted mb-3 d-block" style={{ fontSize: '64px' }}></span>
              <h4 className="font-weight-bold mb-2">Your Cart is Currently Empty</h4>
              <p className="text-muted mb-4">Explore our signature 24ct gold finish and 1-gram gold jewellery collections.</p>
              <Link to="/shop" className="btn btn-primary px-5 py-3 rounded-pill font-weight-bold">
                Start Shopping Now <i className="icon-arrow-right ml-1"></i>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
