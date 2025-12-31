import React from 'react';

const CoreFeatures = () => {
  const features = [
    {
      title: 'Limer transaction fee',
      description: 'Minimal transaction fees with optimized blockchain technology for cost-effective operations.',
      icon: '⚡'
    },
    {
      title: 'CIC transactions',
      description: 'Cross-chain compatible transactions enabling seamless transfers between different networks.',
      icon: '🔄'
    },
    {
      title: 'Security & flexibility',
      description: 'Advanced security protocols with flexible architecture for enterprise-grade solutions.',
      icon: '🛡️'
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="text-gray-400 text-2xl mb-4">Most powerful & optimise solutions</div>
          <h2 className="section-title mb-4">
            Core features of <span className="gradient-text">Iconic</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover the powerful features that make our platform stand out in the blockchain space
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glass-card p-10 hover:bg-white/[0.06] transition-all duration-300 group cursor-pointer"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 rounded-2xl gradient-button flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{feature.icon}</span>
              </div>

              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>

              {/* Hover Indicator */}
              <div className="mt-8 pt-6 border-t border-white/10 group-hover:border-gradient-start/30 transition-colors">
                <div className="w-8 h-1 gradient-button rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;