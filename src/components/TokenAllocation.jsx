// src/components/Timeline.jsx
import React from 'react';

const Timeline = () => {
  const timelineItems = [
    { date: 'FEBRUARY 01, 2025', title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY21, 2025', title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY 21, 2025', title: 'Launch of crypto converter' },
    { date: 'JANUARY01, 2025', title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY21, 2025', title: 'Start of ICO project worldwide' },
    { date: 'JANUARY 21, 2025', title: 'Launch of the tutorial and resource' },
    { date: 'JANUARY 21, 2025', title: 'Launch of iconic mobile version (iOs)' }
  ];

  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <h1 className="text-[48px] font-black mb-6">ROADMAP</h1>
          <h2 className="text-[32px] font-bold mb-4">Timeline about details funding & development goals.</h2>
          <div className="w-full h-[2px] bg-gradient-primary mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Visual Timeline with Background Image */}
          <div className="relative">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 opacity-20">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/90 to-transparent"></div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 p-8">
              {/* Vertical Line */}
              <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gradient-start via-gradient-end to-transparent"></div>
              
              {/* Timeline Items */}
              <div className="space-y-6">
                {timelineItems.slice(0, 4).map((item, index) => (
                  <div key={index} className="relative pl-16">
                    {/* Dot */}
                    <div className="absolute left-0 top-4 w-12 h-12 flex items-center justify-center">
                      <div className="w-4 h-4 border-4 border-dark-bg gradient-button"></div>
                    </div>
                    
                    <div className="p-6 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                      <div className="text-gradient-text font-bold text-lg mb-3">{item.date}</div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 backdrop-blur-sm text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">50+</div>
                  <div className="text-gray-400 text-sm">Team Members</div>
                </div>
                <div className="p-4 bg-white/5 backdrop-blur-sm text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">$42M</div>
                  <div className="text-gray-400 text-sm">Funding Raised</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - More Timeline Items */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gradient-start via-gradient-end to-transparent"></div>
            
            {/* Timeline Items */}
            <div className="space-y-6">
              {timelineItems.slice(4).map((item, index) => (
                <div key={index} className="relative pl-16">
                  {/* Dot */}
                  <div className="absolute left-0 top-4 w-12 h-12 flex items-center justify-center">
                    <div className="w-4 h-4 border-4 border-dark-bg gradient-button"></div>
                  </div>
                  
                  <div className="p-6 bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="text-gradient-text font-bold text-lg mb-3">{item.date}</div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                </div>
              ))}

              {/* Additional Item */}
              <div className="relative pl-16">
                <div className="absolute left-0 top-4 w-12 h-12 flex items-center justify-center">
                  <div className="w-4 h-4 border-4 border-dark-bg gradient-button animate-pulse"></div>
                </div>
                
                <div className="p-6 bg-gradient-primary/10 border border-gradient-start/30">
                  <div className="text-gradient-text font-bold text-lg mb-3">COMING SOON</div>
                  <h3 className="text-xl font-bold">Major Exchange Listings & Global Expansion</h3>
                  <div className="mt-4">
                    <div className="h-2 bg-white/10">
                      <div className="h-full bg-gradient-primary w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Progress */}
            <div className="mt-12 p-8 bg-white/5">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold gradient-text">Current Progress</div>
                <div className="text-gray-400 text-sm mt-1">Phase 2 of 4 Complete</div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Platform Development</span>
                    <span className="gradient-text">85%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-4/5"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Community Building</span>
                    <span className="gradient-text">72%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-3/4"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Partnerships</span>
                    <span className="gradient-text">63%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-3/5"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Timeline Bar */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-[2px] bg-gradient-primary"></div>
          </div>
          
          <div className="relative flex justify-between">
            {['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025'].map((quarter, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-6 h-6 bg-dark-bg border-4 border-gradient-start mb-2"></div>
                <div className="text-sm font-bold">{quarter}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;