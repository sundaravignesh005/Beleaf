import React from 'react';

const Navbar = () => {
  const menuItems = ['Home', 'About', 'Features', 'Roadmap', 'FAQ', 'Insights'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 lg:px-16 py-6 bg-dark-bg/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg gradient-button flex items-center justify-center">
              <span className="text-white font-black text-xl">i</span>
            </div>
            <span className="text-white font-black text-2xl">ironic</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#9CA3AF] hover:text-white text-sm font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <button className="gradient-button px-8 py-3 rounded-xl text-white font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/20">
            Try it now
          </button>

          {/* Mobile Menu */}
          <button className="lg:hidden text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;