// src/components/Advisors.jsx
import React from 'react';

const Advisors = () => {
  const advisors = [
    {
      name: 'Javier C. Emerson',
      role: 'FOUNDER',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0_sy5dSQ_44g7lnT3Cp2lS34AEEM-m5oKw&s'
    },
    {
      name: 'Diego H. Redmond',
      role: 'CEO',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJQUGw5nPm_EeT8OjTGFftFKzC2UUM-4y85w&s'
    },
    {
      name: 'Julian T. Beaumont',
      role: 'HEAD ADVISOR',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3Nvh99Oz4a7d_s75tV_zODMj6NhK1A5tj-g&s'
    }
  ];

  const stats = [
    { name: 'SICrypto', value: '-90439', change: '' },
    { name: 'SecretByte', value: '-91315', change: '' },
    { name: 'Mystichtain', value: '-31004', change: '' },
    { name: 'PfantromLeclger', value: '-90.902', change: '' },
    { name: 'MystiChain', value: '+50.723', change: '+50.723' },
    { name: 'CipherYault', value: '+50.912', change: '+50.912' },
    { name: 'SecretByte', value: '-51315', change: '-51315' },
    { name: 'MYSTERY', value: '', change: '' }
  ];

  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-[48px] font-black mb-6">Meet with our avengers</h1>
          
          {/* Roles Line */}
          <div className="flex justify-center space-x-12 mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">FOUNDER</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">CEO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">HEAD ADVISOR</div>
            </div>
          </div>

          {/* Advisor Names */}
          <div className="flex justify-center space-x-12 mb-16">
            <div className="text-center">
              <div className="text-xl font-bold">Javier C. Emerson</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">Diego H. Redmond</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">Julian T. Beaumont</div>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-[2px] bg-gradient-primary mb-16"></div>
        </div>

        {/* Advisors Grid with Images */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {advisors.map((advisor, index) => (
            <div 
              key={index}
              className="glass-card p-8 text-center group hover:bg-white/[0.06] transition-all duration-300"
            >
              {/* Avatar with Image */}
              <div className="relative w-48 h-48 mx-auto mb-8 overflow-hidden">
                <img
                  src={advisor.image}
                  alt={advisor.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 to-transparent"></div>
              </div>

              {/* Details */}
              <div className="gradient-text font-bold text-xl mb-3">{advisor.role}</div>
              <h3 className="text-2xl font-bold mb-6">{advisor.name}</h3>

              {/* Social Links */}
              <div className="flex justify-center space-x-4">
                {['twitter', 'linkedin', 'github'].map((social) => (
                  <button
                    key={social}
                    className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-gradient-primary/20 transition-all duration-300"
                  >
                    <span className="font-medium">
                      {social === 'twitter' ? '𝕏' : social === 'linkedin' ? 'in' : 'gh'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Grid - EXACT FROM IMAGE */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 hover:bg-white/[0.06] transition-all duration-300">
              <div className="flex justify-between items-start mb-3">
                <div className="text-gray-400 font-medium text-sm">{stat.name}</div>
                {stat.change && (
                  <div className={`text-sm font-bold ${
                    stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {stat.change}
                  </div>
                )}
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              
              {/* Progress Indicator */}
              {stat.value && (
                <div className="mt-4">
                  <div className="h-1 bg-white/10">
                    <div 
                      className={`h-full ${
                        stat.value.startsWith('+') ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: '60%' }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="glass-card p-6">
            <div className="text-gray-400 text-sm mb-2">Total Investment</div>
            <div className="text-2xl font-bold">$42.8M</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-gray-400 text-sm mb-2">Success Rate</div>
            <div className="text-2xl font-bold gradient-text">98.7%</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-gray-400 text-sm mb-2">Active Projects</div>
            <div className="text-2xl font-bold">24</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advisors;