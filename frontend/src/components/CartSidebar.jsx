import React from 'react';
import { useCart } from '../context/CartContext';

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, cartTotal } = useCart();

  return (
    <>
      {/* 1. Dark Background Overlay (Clicks outside close the cart) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* 2. The Sliding Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-black text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-orange-500 text-3xl font-light">&times;</button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <span className="text-6xl block mb-4">🛒</span>
              <p className="font-medium">Your cart is currently empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item._id} className="flex gap-4 border-b border-gray-50 pb-6">
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl border border-gray-100">
                  📦
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-800 line-clamp-2 leading-tight">{item.name}</h4>
                    <p className="text-gray-400 text-xs mt-1 font-medium uppercase tracking-wider">Qty: {item.qty}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="font-black text-orange-500 text-lg">₹{item.price * item.qty}</span>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-400 hover:text-red-600 text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout Button */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <div className="flex justify-between items-center mb-6 text-xl font-black text-gray-900">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>
          <button 
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-black text-lg hover:bg-orange-600 transition shadow-lg shadow-orange-500/30 disabled:opacity-50 disabled:shadow-none"
            disabled={cartItems.length === 0}
            onClick={() => alert("Checkout flow coming soon!")}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;