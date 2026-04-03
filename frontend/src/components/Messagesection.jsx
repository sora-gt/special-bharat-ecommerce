import React from 'react';

const MessageSection = () => {
  return (
    <section className="py-16 px-8 bg-gray-50/50">
      <div className="max-w-7xl mx-auto text-center">
        <span className="bg-red-50 text-red-500 px-4 py-1 rounded-full text-sm font-medium mb-4 inline-flex items-center gap-2">
          💝 A Message for You
        </span>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          To All Our <span className="text-orange-500">Special</span> Families
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
          At Special Bharat, we understand your journey. These words are for you — the incredible parents, caregivers, and educators making a difference every day.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
              ♡
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">You Are Not Alone</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Parenting a special child is a journey filled with unique joys and challenges. We're here to support you every step of the way.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
              ☆
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Every Child is a Star</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your child has unlimited potential. With the right tools and support, they can achieve amazing things. Believe in their abilities!
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
              ✧
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Small Steps, Big Victories</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Celebrate every milestone, no matter how small. Each achievement is a testament to your child's strength and your dedication.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;