import { Link } from 'react-router-dom';
import React from 'react';

const Hero = () => {
  return (
    <div className="bg-orange-50/50 py-16 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium">
            ✨ India's #1 Special Needs Store
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Quality Products for <br />
            <span className="text-orange-500">Special </span>
            <span className="text-blue-500">Children</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-md">
            Discover therapy equipment, sensory products, educational toys, and daily living aids designed specifically for children with special needs. Making care accessible and affordable.
          </p>
          <div className="flex gap-4 pt-4">
           <Link to="/shop" className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-orange-600 transition-colors">
              🛍️ Shop Now
              </Link>
                <Link to="/resources" className="bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 px-8 py-3 rounded-full font-medium flex items-center gap-2 transition-colors">
                  Explore Resources →
                 </Link>
          </div>
          <div className="flex gap-6 text-sm text-gray-500 pt-4">
            <span>🚚 Free Shipping 999+</span>
            <span>🔒 Secure Payment</span>
            <span>❤️ Expert Curated</span>
          </div>
        </div>

        {/* Right Content - Image */}
        <div className="flex-1">
          <div className="bg-gray-200 rounded-3xl h-[400px] w-full object-cover shadow-2xl relative overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
               alt="Colorful building blocks" 
               className="w-full h-full object-cover"
             />
             <div className="absolute top-8 left-[-20px] bg-white p-3 rounded-xl shadow-md flex items-center gap-3 animate-pulse hover:animate-none">
               <span className="text-2xl">🎯</span>
               <div>
                 <p className="font-bold text-gray-900">5000+</p>
                 <p className="text-xs text-gray-500">Products</p>
               </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;