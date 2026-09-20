import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { SearchProvider } from './context/SearchContext';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchModal } from './components/layout/SearchModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductSinglePage } from './pages/ProductSinglePage';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { CrmPage } from './pages/CrmPage';

export function App() {
  return (
    <Router>
      <CartProvider>
        <SearchProvider>
          <div className="app-container d-flex flex-column min-vh-100">
            <Navbar />
            <SearchModal />

            <main className="flex-grow-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:id" element={<ProductSinglePage />} />
                <Route path="/product-single.html" element={<ProductSinglePage />} />
                <Route path="/product-single" element={<ProductSinglePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/crm" element={<CrmPage />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </SearchProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
