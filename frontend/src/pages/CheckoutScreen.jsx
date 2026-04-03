import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutScreen = () => {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ street: '', city: '', pincode: '', phone: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is where we will trigger Razorpay/Payment logic later
    alert("Order Placed Successfully! (Simulation)");
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left: Shipping Form */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-black mb-6">Shipping Details</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" 
            placeholder="Street Address" required
            onChange={(e) => setAddress({...address, street: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              className="p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" 
              placeholder="City" required
              onChange={(e) => setAddress({...address, city: e.target.value})}
            />
            <input 
              className="p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" 
              placeholder="Pincode" required
              onChange={(e) => setAddress({...address, pincode: e.target.value})}
            />
          </div>
          <input 
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" 
            placeholder="Phone Number" required
            onChange={(e) => setAddress({...address, phone: e.target.value})}
          />
          <button type="submit" className="w-full bg-orange-500 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-orange-600 transition-all">
            PROCEED TO PAYMENT
          </button>
        </form>
      </div>

      {/* Right: Order Summary */}
      <div className="bg-gray-50 p-8 rounded-3xl h-fit">
        <h2 className="text-2xl font-black mb-6">Order Summary</h2>
        <div className="space-y-4 mb-6">
          {cartItems.map(item => (
            <div key={item._id} className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <p className="font-bold text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                </div>
              </div>
              <span className="font-black">₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{cartTotal}</span></div>
          <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600 font-bold">FREE</span></div>
          <div className="flex justify-between text-xl font-black pt-2"><span>Total</span><span>₹{cartTotal}</span></div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutScreen;