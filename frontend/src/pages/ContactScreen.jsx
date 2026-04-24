import React from 'react';

const ContactScreen = () => {
  return (
    <div className="p-8">
      {/* Top Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Meet the Team</h1>
        <p className="text-gray-500 mt-2">The developers behind the Sparsh E-commerce platform.</p>
      </div>

      {/* Team Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
        
        {/* Member 1: Chittransh */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 text-orange-600 font-bold text-lg flex items-center justify-center rounded-full">
            CS
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Chittransh Saxena</h2>
            <p className="text-sm text-gray-500 font-medium">Developer | BCA Student</p>
            <p className="text-sm text-gray-600 mt-2">Designed and developed the Sparsh platform to provide accessible, high-quality resources for special needs families.</p>
          </div>
        </div>

        {/* Member 2: Hrithik */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 text-orange-600 font-bold text-lg flex items-center justify-center rounded-full">
            HG
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Hrithik Gupta</h2>
            <p className="text-sm text-gray-500 font-medium">Developer | BCA Student</p>
            <p className="text-sm text-gray-600 mt-2">Designed and developed the Sparsh platform to provide accessible, high-quality resources for special needs families.</p>
          </div>
        </div>

        {/* Member 3: Kartik */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 text-orange-600 font-bold text-lg flex items-center justify-center rounded-full">
            KP
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Kartik Paltani</h2>
            <p className="text-sm text-gray-500 font-medium">Developer | BCA Student</p>
            <p className="text-sm text-gray-600 mt-2">Designed and developed the Sparsh platform to provide accessible, high-quality resources for special needs families.</p>
          </div>
        </div>

        {/* Member 4: Krishna */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 text-orange-600 font-bold text-lg flex items-center justify-center rounded-full">
            KS
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Krishna Kant Sharma</h2>
            <p className="text-sm text-gray-500 font-medium">Developer | BCA Student</p>
            <p className="text-sm text-gray-600 mt-2">Designed and developed the Sparsh platform to provide accessible, high-quality resources for special needs families.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactScreen;