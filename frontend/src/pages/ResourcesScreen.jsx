import React from 'react';

const ResourcesScreen = () => {
  // A professional way to handle unbuilt features in a demo
  const handleFeatureClick = (featureName) => {
    alert(`The "${featureName}" feature is currently in development and will be available in v2.0!`);
  };

  const resources = [
    { title: "Educational Articles", desc: "Expert articles on child development, therapy techniques, and parenting tips.", action: "Read Articles", icon: "📖" },
    { title: "Video Tutorials", desc: "Watch therapy exercises and activities you can do at home with your child.", action: "Watch Videos", icon: "🎥" },
    { title: "Free Downloads", desc: "Visual schedules, communication cards, and activity sheets - all free!", action: "Download Now", icon: "📥" },
    { title: "Parent Community", desc: "Connect with other parents, share experiences, and get support.", action: "Join Community", icon: "👥" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
          Free Resources
        </span>
        <h1 className="text-5xl font-black text-gray-900 mb-6">
          Support for Your <span className="text-orange-500">Journey</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Free educational resources, guides, and community support to help you care for your special child. Created by experts, loved by families.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {resources.map((res, index) => (
          <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
            <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center text-2xl mb-6">
              {res.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{res.title}</h3>
            <p className="text-gray-500 mb-8 flex-grow">{res.desc}</p>
            
            {/* The Clickable Interactive Button */}
            <button 
              onClick={() => handleFeatureClick(res.title)}
              className="text-orange-500 font-bold flex items-center gap-2 hover:gap-3 transition-all text-left"
            >
              {res.action} <span aria-hidden="true">→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesScreen;