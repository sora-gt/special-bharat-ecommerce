import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // <-- Import Cart logic

const Bestsellers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // <-- Extract addToCart function

  useEffect(() => {
    fetch('https://special-bharat-ecommerce.onrender.com/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  // Smart Demo Dictionary to ensure images look good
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
    <section className="py-16 px-8 max-w-7xl mx-auto bg-white">
      <div className="text-center mb-12">
        <span className="bg-orange-50 text-orange-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
          Featured Products
        </span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Bestsellers & New Arrivals</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Discover our most loved products, handpicked by therapists and parents.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Link 
            key={product._id} 
            to={`/product/${product._id}`}
            className="group flex flex-col bg-white border border-slate-100 rounded-[2rem] p-5 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative"
          >
            {/* Image Container */}
            <div className="bg-gray-100 rounded-[1.5rem] aspect-square w-full mb-6 relative overflow-hidden flex items-center justify-center">
              <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                <span className="bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-tighter shadow-sm">
                  Bestseller
                </span>
              </div>
              <img 
                src={product.image || getDemoImage(product.name)} 
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
              />
            </div>

            {/* Details Section */}
            <div className="space-y-2 z-10 relative bg-white flex-grow flex flex-col">
              <h3 className="font-bold text-slate-800 text-lg group-hover:text-orange-500 transition-colors duration-200 line-clamp-1">
                {product.name}
              </h3>
              
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-400 text-sm">★★★★★</div>
                <span className="text-slate-400 text-xs font-medium">({product.reviewsCount || Math.floor(Math.random() * 200) + 50})</span>
              </div>

              <div className="text-2xl font-black text-slate-900 pt-2 pb-4">
                ₹{product.price}
              </div>

              {/* The New "Add to Cart" Button */}
              <div className="mt-auto pt-2">
                <button 
                  onClick={(e) => {
                    e.preventDefault(); // <-- EXPERT TRICK: Stops the user from being redirected to the product page!
                    addToCart(product);
                  }}
                  className="w-full bg-orange-100 text-orange-600 hover:bg-orange-500 hover:text-white font-black py-3 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  ADD TO CART
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Bestsellers;