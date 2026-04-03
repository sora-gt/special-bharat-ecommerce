import React from 'react';

const Testimonial = () => {
  return (
    <section className="flex flex-col">
      {/* Orange Quote Banner */}
      <div className="bg-orange-500 py-12 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-white text-xl md:text-2xl font-medium italic leading-relaxed">
            "A child with special needs will inspire you to be a special parent. They don't need to be fixed; they need to be understood, accepted, and loved."
          </p>
          <p className="text-orange-100 mt-4 font-semibold">
            ♡ — The Special Bharat Family
          </p>
        </div>
      </div>

      {/* Testimonial Block */}
      <div className="py-16 px-8 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Trusted by Thousands of Families</h2>
        <p className="text-gray-500 mb-10 text-sm">See what parents and caregivers are saying about their Special Bharat shopping experience.</p>
        
        <div className="max-w-3xl mx-auto bg-white border border-gray-100 shadow-lg rounded-3xl p-10 relative">
          <div className="text-orange-300 text-6xl absolute top-6 left-6 opacity-30 font-serif">"</div>
          <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic relative z-10">
            "Special Bharat has been a lifesaver! Finding quality therapy products used to be so difficult. Now I can order everything my son needs from one place. The sensory toys have made a huge difference in his daily routine."
          </p>
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Priya`} alt="Priya Sharma" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Priya Sharma</p>
              <p className="text-xs text-gray-500">Mother of Arjun (Autism)</p>
            </div>
          </div>

          {/* Slider Dots Placeholder */}
          <div className="flex justify-center gap-2 mt-6">
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
            <span className="w-6 h-2 rounded-full bg-orange-500"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;