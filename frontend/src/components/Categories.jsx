import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    { title: "Sensory Toys", products: "45 Products", img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=500&q=60" },
    { title: "Communication Devices", products: "28 Products", img: "https://images.unsplash.com/photo-1544256718-3b62eb73e728?auto=format&fit=crop&w=500&q=60" },
    { title: "Therapy Equipment", products: "35 Products", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=500&q=60" },
    { title: "Mobility Aids", products: "22 Products", img: "https://images.unsplash.com/photo-1581090464707-f6eb47abc65f?auto=format&fit=crop&w=500&q=60" },
    { title: "Adaptive Clothing", products: "40 Products", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=60" },
    { title: "Educational Materials", products: "55 Products", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500&q=60" },
    { title: "Daily Living Aids", products: "32 Products", img: "https://images.unsplash.com/photo-1581089781785-61c1692ce019?auto=format&fit=crop&w=500&q=60" },
    { title: "Calming Products", products: "38 Products", img: "https://images.unsplash.com/photo-1522771730849-f4d04d169002?auto=format&fit=crop&w=500&q=60" },
  ];

  return (
    <section className="py-16 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
          Shop by Category
        </span>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Find What Your Child Needs</h2>
      </div>

      {/* Grid displays all 8 items seamlessly */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <Link 
            to="/shop" 
            key={index} 
            className="rounded-2xl h-64 relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
          >
            <img 
              src={cat.img} 
              alt={cat.title} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
            
            <div className="relative z-20 h-full flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-bold mb-1">{cat.title}</h3>
              <p className="text-sm text-gray-300 mb-3">{cat.products}</p>
              <span className="text-sm font-semibold flex items-center gap-1 group-hover:gap-2 group-hover:text-orange-400 transition-all">
                Shop Now <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;