import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ShopScreen = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(10000);

  const { addToCart } = useCart();

  const categories = [
    "All", "Sensory Toys", "Communication Devices", "Therapy Equipment", 
    "Mobility Aids", "Adaptive Clothing", "Educational Materials", "Daily Living Aids"
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'https://special-bharat-ecommerce.onrender.com';
        const { data } = await axios.get(`${API_URL}/api/products`);
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = products;

    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    result = result.filter(p => p.price <= priceRange);

    setFilteredProducts(result);
  }, [category, search, priceRange, products]);

  // SMART DEMO DICTIONARY (PROXY FIX)
  // THE NUCLEAR OPTION: Generates local vector graphics instantly. Cannot be blocked.
  // THE PROFESSIONAL WAY: Serving real images locally from the public folder
  const getDemoImage = (productName) => {
    if (!productName) return "/images/toys.jpg"; // Default fallback
    
    const name = productName.toLowerCase();
    
    // Now perfectly matches your .jpg files
    if (name.includes('earmuff') || name.includes('noise')) return "/images/earmuffs.jpg";
    if (name.includes('utensil') || name.includes('grip') || name.includes('board')) return "/images/utensils.jpg";
    if (name.includes('chew') || name.includes('necklace')) return "/images/necklace.jpg";
    if (name.includes('weighted') || name.includes('calm') || name.includes('blanket')) return "/images/blanket.jpg";
    if (name.includes('sensory') || name.includes('toy') || name.includes('cube')) return "/images/toys.jpg";
      
    // Fallback for anything else
    return "/images/toys.jpg"; 
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-black text-gray-900 mb-4 uppercase tracking-tighter">Categories</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`block w-full text-left px-4 py-2 rounded-xl text-sm font-bold transition-all ${category === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-black text-gray-900 mb-4 uppercase tracking-tighter">Price Range</h3>
            <input 
              type="range" min="0" max="10000" step="500"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs font-bold text-gray-400 mt-2">
              <span>₹0</span>
              <span>Up to ₹{priceRange}</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Search Bar */}
          <div className="mb-8 relative">
            <input 
              type="text"
              placeholder="Search for special needs products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none transition-all shadow-sm"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl opacity-40">🔍</span>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => <div key={i} className="h-96 bg-gray-100 rounded-[2rem] animate-pulse"></div>)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product._id} className="group bg-white border border-gray-100 rounded-[2rem] p-5 hover:shadow-2xl transition-all duration-300">
                  <Link to={`/product/${product._id}`}>
                    <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-4 bg-gray-50 relative">
                      <img 
                        src={product.image || getDemoImage(product.name)} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{product.name}</h3>
                    <p className="text-orange-500 font-black text-xl mb-4">₹{product.price}</p>
                  </Link>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-orange-500 transition-colors"
                  >
                    ADD TO CART
                  </button>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">🏜️</span>
              <p className="text-gray-400 font-bold">No products found matching your filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ShopScreen;