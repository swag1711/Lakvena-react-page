import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Telangana',
    pincode: '',
    paymentMethod: 'whatsapp'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const siteOrigin = typeof window !== 'undefined' ? window.location.origin : '';

    const itemsText = cartItems.map((item, index) => {
      const fullImgUrl = item.image ? (item.image.startsWith('http') ? item.image : `${siteOrigin}/${item.image.replace(/^\//, '')}`) : '';
      return `${index + 1}. *${item.name}* (Qty: ${item.quantity})\n   🖼️ Image: ${fullImgUrl}`;
    }).join('\n\n');

    const waMessage = `Hello Lakvena Collections! 👋\n\nI would like to place an order for the following items:\n\n${itemsText}\n\n📦 *Customer & Shipping Details:*\n👤 Name: ${formData.firstName} ${formData.lastName}\n📞 Phone: ${formData.phone}\n📧 Email: ${formData.email}\n🏠 Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}\n💳 Payment Method: ${formData.paymentMethod === 'whatsapp' ? 'WhatsApp / UPI' : 'Cash on Delivery (COD)'}\n\nPlease confirm availability and dispatch details. Thank you!`;

    const waUrl = `https://api.whatsapp.com/send?phone=918500033085&text=${encodeURIComponent(waMessage)}`;

    clearCart();
    window.open(waUrl, '_blank');
    setIsOrdered(true);
  };

  if (isOrdered) {
    return (
      <div className="py-5 bg-light text-center">
        <div className="container py-5">
          <div className="bg-white p-5 rounded-lg shadow-sm mx-auto" style={{ maxWidth: '600px', border: '2px solid #25D366' }}>
            <span className="icon-check-circle text-success mb-3 d-block" style={{ fontSize: '64px' }}></span>
            <h3 className="font-weight-bold mb-2" style={{ color: '#7A0016' }}>Order Submitted Successfully!</h3>
            <p className="text-muted mb-4">
              Thank you for choosing Lakvena Collections. Our boutique executive will contact you via WhatsApp &amp; Call shortly to confirm dispatch.
            </p>
            <Link to="/" className="btn btn-primary px-4 py-3 rounded-pill font-weight-bold">
              Back to Home Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-md-10 text-center heading-section">
            <span className="shop-sub-tagline mb-2 d-inline-block">SECURE CHECKOUT</span>
            <h2 className="shop-main-heading mb-2">Billing &amp; Delivery Details</h2>
            <p className="text-muted">Enter your shipping details below to finalize your order.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="row">
          {/* Left Column: Form Fields */}
          <div className="col-md-7 mb-4">
            <div className="bg-white p-4 rounded-lg shadow-sm" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <h5 className="font-weight-bold mb-3" style={{ color: '#5E0011' }}>Shipping Address</h5>
              <div className="form-row">
                <div className="form-group col-md-6">
                  <label className="font-weight-semibold">First Name *</label>
                  <input type="text" name="firstName" className="form-control" required value={formData.firstName} onChange={handleChange} />
                </div>
                <div className="form-group col-md-6">
                  <label className="font-weight-semibold">Last Name *</label>
                  <input type="text" name="lastName" className="form-control" required value={formData.lastName} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-6">
                  <label className="font-weight-semibold">Phone / WhatsApp Number *</label>
                  <input type="tel" name="phone" className="form-control" required value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group col-md-6">
                  <label className="font-weight-semibold">Email Address *</label>
                  <input type="email" name="email" className="form-control" required value={formData.email} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label className="font-weight-semibold">Street Address *</label>
                <input type="text" name="address" className="form-control" required value={formData.address} onChange={handleChange} placeholder="House / Flat No, Street, Landmark" />
              </div>

              <div className="form-row">
                <div className="form-group col-md-5">
                  <label className="font-weight-semibold">City *</label>
                  <input type="text" name="city" className="form-control" required value={formData.city} onChange={handleChange} />
                </div>
                <div className="form-group col-md-4">
                  <label className="font-weight-semibold">State *</label>
                  <input type="text" name="state" className="form-control" required value={formData.state} onChange={handleChange} />
                </div>
                <div className="form-group col-md-3">
                  <label className="font-weight-semibold">Pincode *</label>
                  <input type="text" name="pincode" className="form-control" required value={formData.pincode} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="col-md-5">
            <div className="bg-white p-4 rounded-lg shadow-sm" style={{ border: '2px solid rgba(212,175,55,0.4)' }}>
              <h5 className="font-weight-bold mb-3" style={{ color: '#5E0011', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>
                Your Order ({cartItems.length} items)
              </h5>

              <ul className="list-unstyled mb-3">
                {cartItems.map(item => (
                  <li key={item.id} className="d-flex justify-content-between py-2 border-bottom small">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-weight-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </li>
                ))}
              </ul>

              <div className="d-flex justify-content-between h5 font-weight-bold my-3" style={{ color: '#7A0016' }}>
                <span>Total Amount:</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>

              <div className="form-group mt-3">
                <label className="font-weight-semibold d-block">Select Payment Option:</label>
                <div className="custom-control custom-radio mb-2">
                  <input type="radio" id="pay1" name="paymentMethod" value="whatsapp" className="custom-control-input" defaultChecked />
                  <label className="custom-control-label" htmlFor="pay1">Confirm &amp; Pay via WhatsApp / UPI</label>
                </div>
                <div className="custom-control custom-radio">
                  <input type="radio" id="pay2" name="paymentMethod" value="cod" className="custom-control-input" />
                  <label className="custom-control-label" htmlFor="pay2">Cash on Delivery (COD)</label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block py-3 font-weight-bold rounded-pill shadow-lg mt-4" style={{ fontSize: '16px' }}>
                Place Order Now <i className="icon-arrow-right ml-1"></i>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
