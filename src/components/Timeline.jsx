// src/components/Timeline.jsx
import React from 'react';

const Timeline = () => {
  const timelineItems = [
    { 
      date: 'JANUARY 1, 2025', 
      title: 'Creation of the idea of iconic project',
      description: 'Initial concept development and planning phase'
    },
    { 
      date: 'JANUARY 2, 2025', 
      title: 'Creation of the idea of iconic project',
      description: 'Refinement and validation of core concepts'
    },
    { 
      date: 'JANUARY 3, 2025', 
      title: 'Launch of crypto convertor',
      description: 'Development and deployment of cryptocurrency converter tool'
    },
    { 
      date: 'JANUARY 4, 2025', 
      title: 'Creation of the idea of iconic project',
      description: 'Further development and team expansion'
    },
    { 
      date: 'JANUARY 5, 2025', 
      title: 'Creation of the idea of iconic project',
      description: 'Market research and competitor analysis'
    },
    { 
      date: 'JANUARY 6, 2025', 
      title: 'Lauren of the tutorial and resource',
      description: 'Educational content creation and resource development'
    },
    { 
      date: 'JANUARY 6, 2025', 
      title: 'Lauren of iconic mobile version (f0a)',
      description: 'Mobile application development and testing phase'
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-16 bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <div className="mb-16">
          <h1 className="text-[48px] font-black mb-6 text-center">
            Timeline about details funding & development goals.
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Image Container */}
          <div className="relative">
            {/* Image Container */}
            <div className="glass-card p-4 mb-8">
              <div className="w-full h-[400px] overflow-hidden">
                <img
                  src="https://m.media-amazon.com/images/I/616iHCE1HeL._AC_UF350,350_QL80_.jpg"
                  alt="Timeline Visualization"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 text-center">
                <div className="text-sm text-gray-400">Visual Timeline Representation</div>
              </div>
            </div>

            {/* First Timeline Item */}
            <div className="glass-card p-8">
              <div className="mb-6">
                <div className="inline-block px-4 py-2 bg-gradient-primary/20 border border-gradient-primary/30 mb-4">
                  <span className="text-gradient-primary text-sm font-bold uppercase">
                    First Milestone
                  </span>
                </div>
                
                <h2 className="text-[28px] font-bold mb-4">
                  Creation of the idea of iconic project
                </h2>
                <p className="text-gray-400 mb-6">
                  The foundational phase where the core concept was born, setting the stage for revolutionary blockchain solutions.
                </p>
              </div>

              {/* Progress Bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Concept Development</span>
                    <span className="gradient-text font-bold">100%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Team Formation</span>
                    <span className="gradient-text font-bold">85%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-4/5"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Initial Funding</span>
                    <span className="gradient-text font-bold">60%</span>
                  </div>
                  <div className="h-2 bg-white/10">
                    <div className="h-full bg-gradient-primary w-3/5"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Timeline List */}
          <div>
            {/* Timeline Vertical Line */}
            <div className="relative pl-12">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gradient-start via-gradient-end to-transparent"></div>
              
              <div className="space-y-8">
                {timelineItems.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Timeline Dot */}
                    <div className="absolute left-[-48px] top-6 w-8 h-8 flex items-center justify-center">
                      <div className="w-4 h-4 border-4 border-dark-bg gradient-button"></div>
                    </div>
                    
                    {/* Timeline Card */}
                    <div className="glass-card p-8 hover:bg-white/[0.06] transition-colors">
                      <div className="text-gradient-text font-bold text-lg mb-3">
                        {item.date}
                      </div>
                      <h3 className="text-xl font-bold mb-4">
                        {item.title}
                      </h3>
                      <p className="text-gray-400">
                        {item.description}
                      </p>
                      
                      {/* Progress Indicator */}
                      <div className="mt-6">
                        <div className="h-2 bg-white/10">
                          <div 
                            className="h-full bg-gradient-primary"
                            style={{ width: `${(index + 1) * 12}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-sm mt-2">
                          <span className="text-gray-400">Phase {index + 1} of {timelineItems.length}</span>
                          <span className="gradient-text font-bold">
                            {Math.round((index + 1) * (100 / timelineItems.length))}% Complete
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Funding Status */}
            <div className="mt-12 glass-card p-8">
              <h3 className="text-2xl font-bold mb-6">Funding Status</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Seed Round</span>
                    <span className="font-bold">$4.2M / $5M</span>
                  </div>
                  <div className="h-3 bg-white/10">
                    <div className="h-full bg-gradient-primary w-4/5"></div>
                  </div>
                  <div className="text-right text-sm mt-1">
                    <span className="gradient-text font-bold">84% Funded</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Series A Target</span>
                    <span className="font-bold">$0 / $15M</span>
                  </div>
                  <div className="h-3 bg-white/10">
                    <div className="h-full bg-gradient-primary w-1/10"></div>
                  </div>
                  <div className="text-right text-sm mt-1">
                    <span className="gradient-text font-bold">Starting Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-20 glass-card p-10">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-3">7</div>
              <div className="text-lg font-bold mb-2">Total Milestones</div>
              <div className="text-gray-400 text-sm">Planned timeline events</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-3">6</div>
              <div className="text-lg font-bold mb-2">Days Completed</div>
              <div className="text-gray-400 text-sm">From January 1-6, 2025</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-3">$4.2M</div>
              <div className="text-lg font-bold mb-2">Funding Secured</div>
              <div className="text-gray-400 text-sm">Initial investment raised</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-3">85%</div>
              <div className="text-lg font-bold mb-2">Overall Progress</div>
              <div className="text-gray-400 text-sm">Development completion</div>
            </div>
          </div>
        </div>

        {/* Coming Next */}
        <div className="mt-12 glass-card p-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-bold mb-2">Next Major Milestone</div>
              <div className="text-gray-400">Mainnet Launch & Global Expansion</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold gradient-text mb-2">JANUARY 7, 2025</div>
              <button className="gradient-button px-8 py-3 text-white font-bold">
                View Roadmap
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;