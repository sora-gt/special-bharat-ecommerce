import React from 'react';

const ContactScreen = () => {
  return (
    <div className="min-h-[80vh] bg-gray-50 pt-16 pb-24">
      <div className="max-w-3xl mx-auto px-4 text-center mb-12">
        <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
          Project Details
        </span>
        <h1 className="text-5xl font-black text-gray-900 mb-4">
          About the <span className="text-orange-500">Developer</span>
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-8">
        
        {/* Developer Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="w-20 h-20 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-3xl font-black">
            HG
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Hrithik Gupta</h2>
            <p className="text-gray-500 font-medium">Lead Developer | BCA Student</p>
            <p className="text-gray-600 mt-2">
              Designed and developed the Special Bharat E-commerce platform to provide accessible, high-quality resources for special needs families.
            </p>
          </div>
        </div>

        {/* Project Guide Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Guide</h2>
          <p className="text-gray-500 font-medium mb-6">[Insert Guide's Name Here]</p>
          
          <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 relative">
            <span className="absolute -top-4 left-6 text-4xl bg-orange-50 px-2 text-orange-300">"</span>
            <p className="text-gray-700 italic relative z-10 pt-2">
              "[Insert your guide's comments or feedback here. This space is perfect for an official endorsement or a note on the technical execution of the project.]"
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactScreen;