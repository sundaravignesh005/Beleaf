import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TokenSales from './components/TokenSales';
import CoreFeatures from './components/CoreFeatures';
import Timeline from './components/Timeline';
import Advisors from './components/Advisors';
import TokenAllocation from './components/TokenAllocation';
import MultiDevice from './components/MultiDevice';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-dark-bg">
      <Navbar />
      <Hero />
      <TokenSales />
      <CoreFeatures />
      <Timeline />
      <Advisors />
      <TokenAllocation />
      <MultiDevice />
      <FAQ />
      <Contact />
      
      {/* Footer */}
      <footer className="py-12 px-6 lg:px-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-10 h-10 rounded-lg gradient-button flex items-center justify-center">
                <span className="text-white font-black text-xl">i</span>
              </div>
              <span className="text-white font-black text-2xl">ironic</span>
            </div>
            
            <div className="text-gray-400 text-center md:text-left mb-6 md:mb-0">
              <div className="text-sm">© 2024 Iconic Blockchain. All rights reserved.</div>
              <div className="text-xs mt-2">Built with innovation and security in mind</div>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;