import { useState } from 'react';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CartProvider } from './context/CartContext';

import Nav from './components/Nav';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Shop from './components/Shop';
import About from './components/About';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Toast from './components/Toast';

const PAYPAL_CLIENT_ID = 'AdQ_ttc6aRVtDABeUFtjNedX9msg5dBaLyjVt9LeQZFgDJjiC5OEvdnKbwSQMoeTVT-8WIBnYQtKO4p-';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  const handleCategorySelect = (category) => {
    setActiveFilter(category);
    setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <PayPalScriptProvider options={{ 'client-id': PAYPAL_CLIENT_ID, currency: 'USD' }}>
      <CartProvider>
        <Nav />
        <main>
          <Hero />
          <Categories onSelect={handleCategorySelect} />
          <Shop activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          <About />
        </main>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <Toast />
      </CartProvider>
    </PayPalScriptProvider>
  );
}
