import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('login');

  return (
    <div className="login-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="bg-white p-4 p-md-5 rounded-lg shadow-sm" style={{ border: '2px solid rgba(212,175,55,0.3)' }}>
              {/* Logo Header */}
              <div className="text-center mb-4">
                <img src="/images/L-logo.png" alt="Lakvena Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', border: '3px solid #FFD700', objectFit: 'cover' }} />
                <h4 className="font-weight-bold mt-2 mb-0" style={{ color: '#7A0016' }}>Lakvena Collections</h4>
                <small className="text-muted">Account Portal</small>
              </div>

              {/* Tab Selector */}
              <div className="d-flex justify-content-center mb-4 border-bottom">
                <button
                  onClick={() => setActiveTab('login')}
                  className={`btn btn-link font-weight-bold px-4 py-2 ${activeTab === 'login' ? 'text-danger border-bottom border-danger' : 'text-muted'}`}
                  style={{ textDecoration: 'none', borderBottomWidth: activeTab === 'login' ? '3px' : '0' }}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  className={`btn btn-link font-weight-bold px-4 py-2 ${activeTab === 'register' ? 'text-danger border-bottom border-danger' : 'text-muted'}`}
                  style={{ textDecoration: 'none', borderBottomWidth: activeTab === 'register' ? '3px' : '0' }}
                >
                  Create Account
                </button>
              </div>

              {/* Login Form */}
              {activeTab === 'login' ? (
                <form onSubmit={(e) => { e.preventDefault(); alert('Sign in successful!'); }}>
                  <div className="form-group mb-3">
                    <label className="font-weight-semibold">Email or Mobile Number</label>
                    <input type="text" className="form-control" placeholder="Enter email or 10-digit mobile" required />
                  </div>
                  <div className="form-group mb-3">
                    <label className="font-weight-semibold">Password</label>
                    <input type="password" className="form-control" placeholder="Enter password" required />
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4 small">
                    <div className="custom-control custom-checkbox">
                      <input type="checkbox" className="custom-control-input" id="rememberMe" />
                      <label className="custom-control-label" htmlFor="rememberMe">Remember Me</label>
                    </div>
                    <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-danger font-weight-bold">Forgot Password?</a>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block py-3 font-weight-bold rounded-pill">
                    Sign In to Account
                  </button>
                </form>
              ) : (
                /* Register Form */
                <form onSubmit={(e) => { e.preventDefault(); alert('Account registered successfully!'); }}>
                  <div className="form-group mb-3">
                    <label className="font-weight-semibold">Full Name</label>
                    <input type="text" className="form-control" placeholder="Your full name" required />
                  </div>
                  <div className="form-group mb-3">
                    <label className="font-weight-semibold">Mobile Number</label>
                    <input type="tel" className="form-control" placeholder="+91 XXXXX XXXXX" required />
                  </div>
                  <div className="form-group mb-3">
                    <label className="font-weight-semibold">Email Address</label>
                    <input type="email" className="form-control" placeholder="name@example.com" required />
                  </div>
                  <div className="form-group mb-4">
                    <label className="font-weight-semibold">Create Password</label>
                    <input type="password" className="form-control" placeholder="Minimum 6 characters" required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block py-3 font-weight-bold rounded-pill">
                    Create New Account
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
