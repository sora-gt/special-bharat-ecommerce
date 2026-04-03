import ContactScreen from './pages/ContactScreen';
import CheckoutScreen from './pages/CheckoutScreen';import ResourcesScreen from './pages/ResourcesScreen';
import ShopScreen from './pages/ShopScreen';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout & Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';

// Home Page Sections
import Hero from './components/Hero';
import Categories from './components/Categories';
import Bestsellers from './components/Bestsellers';
import MessageSection from './components/Messagesection'; 
import Testimonial from './components/Testimonial';

// Pages
import ProductScreen from './pages/ProductScreen';
import LoginScreen from './pages/LoginScreen';
import RegisterScreen from './pages/RegisterScreen';

// Bundle the home components
const HomeScreen = () => (
  <>
    <Hero />
    <Categories />
    <Bestsellers />
    <MessageSection />
    <Testimonial />
  </>
);

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-white relative">
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
        
        {/* THIS IS WHERE ALL ROUTES GO */}
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/product/:id" element={<ProductScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/resources" element={<ResourcesScreen />} />
          <Route path="/shop" element={<ShopScreen />} /> 
          <Route path="/contact" element={<ContactScreen />} />
        </Routes>

        <Footer />

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;