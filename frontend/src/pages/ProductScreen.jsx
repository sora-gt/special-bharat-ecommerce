import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductScreen = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'https://special-bharat-ecommerce.onrender.com';
        const { data } = await axios.get(`${API_URL}/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // SMART DEMO DICTIONARY: 
  // Looks at the product name and returns a highly relevant, premium image.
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
  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-xl font-bold text-orange-500 animate-pulse">Loading Product...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="text-gray-400 hover:text-orange-500 font-bold text-sm mb-8 inline-block transition-colors tracking-wider">
        ← BACK TO SHOP
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Left: Dynamic Product Image (FIXED: Fluid & Beautiful) */}
        <div className="bg-gray-100 rounded-[2rem] overflow-hidden h-[350px] md:h-[500px] flex items-center justify-center shadow-lg group">
          <img 
            src={product.image || getDemoImage(product.name)} 
            alt={product.name}
            // Removed padding, using object-cover so it fills the rounded box completely
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-center">
          <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-3">
            {product.category || 'Daily Living Aids'}
          </span>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400 text-lg">
              {"★".repeat(Math.floor(product.rating || 5))}{"☆".repeat(5 - Math.floor(product.rating || 5))}
            </div>
            <span className="text-gray-400 text-sm font-medium">({product.reviewsCount || 0} reviews)</span>
          </div>

          <div className="text-4xl font-black text-gray-900 mb-8">
            ₹{product.price}
          </div>

          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            {product.description || "Designed specifically to improve daily living, this product provides durability, comfort, and ease of use for special needs children."}
          </p>

          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-black py-5 rounded-2xl shadow-lg shadow-orange-500/30 transition-all active:scale-[0.98]"
          >
            ADD TO CART
          </button>

          {/* Extra Product Info Badges */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-gray-100 pt-8">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <span className="block text-gray-400 font-bold text-xs uppercase tracking-wider mb-1">Availability</span>
              <span className="font-black text-green-500">In Stock</span>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <span className="block text-gray-400 font-bold text-xs uppercase tracking-wider mb-1">Age Range</span>
              <span className="font-black text-gray-900">{product.ageRange || 'All ages'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;