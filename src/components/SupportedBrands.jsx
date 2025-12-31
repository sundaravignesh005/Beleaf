import React from 'react';

const SupportedBrands = () => {
  const brands = [
    { name: 'Meta', logo: 'M' },
    { name: 'Google', logo: 'G' },
    { name: 'Microsoft', logo: 'MS' },
    { name: 'Amazon', logo: 'A' },
    { name: 'Apple', logo: '🍎' },
    { name: 'Tesla', logo: 'T' }
  ];

  return (
    <section className="py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card p-8">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {brands.map((brand, index) => (
              <div 
                key={index}
                className="opacity-40 hover:opacity-70 transition-opacity duration-300 transform hover:scale-110"
              >
                <div className="text-3xl font-bold text-gray-400">{brand.logo}</div>
                <div className="text-sm text-gray-500 mt-2">{brand.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportedBrands;