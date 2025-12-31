// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 lg:px-16 overflow-hidden">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://m.media-amazon.com/images/I/51tscYIkYCL._AC_UF894,1000_QL80_.jpg"
          alt="Abstract blockchain technology background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0f] via-[#0b0b0f]/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-transparent"></div>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-30" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-20 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="lg:w-1/2">
            {/* Tag */}
            <div className="inline-flex items-center px-5 py-2 rounded-full border border-[#6C4CFF]/30 bg-[#6C4CFF]/10 mb-10 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-gradient-primary mr-2"></div>
              <span className="text-[#8B5CF6] text-xs font-bold uppercase tracking-widest">
                A NEW SMART BLOCK CHAIN
              </span>
            </div>

            {/* Main Heading with exact punctuation */}
            <h1 className="text-[80px] leading-[90px] font-black text-white tracking-tight mb-8">
              <span className="block">Investing in.</span>
              <span className="block">thing backed</span>
              <span className="block">by products</span>
            </h1>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 mt-16">
              <button className="gradient-button px-10 py-5 rounded-xl text-white font-bold text-lg min-w-[200px] uppercase tracking-wide">
                Whitepaper
              </button>
              <button className="gradient-border px-10 py-5 rounded-xl text-white font-bold text-lg min-w-[200px] uppercase tracking-wide hover:bg-gradient-primary/10">
                Purchase Token
              </button>
            </div>
          </div>

          {/* Right - 3D Abstract Elements */}
        
        </div>

        {/* Stats Bar */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '$4.2B+', label: 'Total Volume' },
            { value: '500K+', label: 'Users' },
            { value: '150+', label: 'Countries' },
            { value: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;