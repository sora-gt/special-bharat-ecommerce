import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full">
      {/* Blue Help Banner */}
      <div className="bg-blue-500 py-16 px-8 text-center text-white relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full opacity-50 blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-600 rounded-full opacity-50 blur-2xl"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Need Help Finding the Right Products?</h2>
          <p className="text-blue-100 mb-8">
            Our expert team is here to guide you. Whether you need therapy equipment, sensory products, or educational materials, we'll help you find the perfect solutions for your child's unique needs.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition">
              🛍️ Browse Products
            </button>
            <button className="border border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition">
              💬 Chat with us on WhatsApp →
            </button>
          </div>
        </div>
      </div>

      {/* Dark Footer Section */}
      <div className="bg-gray-900 pt-12 pb-8 px-8 text-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Guarantees Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-gray-800 pb-10 mb-10 text-center">
            <div>
              <div className="text-2xl mb-2">🚚</div>
              <h4 className="font-bold text-sm">Free Shipping</h4>
              <p className="text-xs text-gray-400">On orders over ₹999</p>
            </div>
            <div>
              <div className="text-2xl mb-2">🔒</div>
              <h4 className="font-bold text-sm">Secure Payment</h4>
              <p className="text-xs text-gray-400">100% secure checkout</p>
            </div>
            <div>
              <div className="text-2xl mb-2">📦</div>
              <h4 className="font-bold text-sm">Easy Returns</h4>
              <p className="text-xs text-gray-400">10-day return policy</p>
            </div>
            <div>
              <div className="text-2xl mb-2">❤️</div>
              <h4 className="font-bold text-sm">Made with Care</h4>
              <p className="text-xs text-gray-400">For special families</p>
            </div>
          </div>

          {/* Subscribe Box */}
          <div className="bg-orange-600 rounded-2xl p-8 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-1">Subscribe for Special Offers</h3>
              <p className="text-orange-200 text-sm">Get exclusive deals, new product updates, and resources for special needs care.</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input 
                type="email" 
                placeholder="Enter your email..." 
                className="px-4 py-2 rounded-lg text-gray-900 w-full md:w-64 focus:outline-none"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Row Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-400">
            <div>
              <h4 className="text-white font-bold mb-4 text-base flex items-center gap-2">
                <div className="bg-orange-500 text-white p-1 rounded">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
                Special Bharat
              </h4>
              <p className="mb-4">Empowering special needs families with quality products and resources.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Shop by Category</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-orange-400">Sensory Toys</a></li>
                <li><a href="#" className="hover:text-orange-400">Therapy Equipment</a></li>
                <li><a href="#" className="hover:text-orange-400">Communication</a></li>
                <li><a href="#" className="hover:text-orange-400">Daily Living</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-orange-400">About Us</a></li>
                <li><a href="#" className="hover:text-orange-400">Track Order</a></li>
                <li><a href="#" className="hover:text-orange-400">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-orange-400">Return Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Contact Us</h4>
              <ul className="space-y-2">
                <li>📞 +91 9669 143 100</li>
                <li>✉️ support@specialbharat.com</li>
                <li>📍 Mathura, Uttar Pradesh</li>
              </ul>
            </div>
          </div>

          <div className="text-center text-xs text-gray-500 mt-12 pt-8 border-t border-gray-800">
            © 2026 Special Bharat. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;