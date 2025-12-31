// src/components/TokenSales.jsx
import React from 'react';

const TokenSales = () => {
  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Card - Token Sales Progress - EXACT FROM IMAGE */}
          <div className="glass-card p-10">
            <h1 className="text-[32px] font-black mb-8">Token sales progress</h1>
            
            {/* Progress Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-white/5">
                <div className="text-gray-400 text-sm mb-2">TOTAL COIN</div>
                <div className="text-2xl font-bold">3,499,000</div>
              </div>
              
              <div className="p-6 bg-white/5">
                <div className="text-gray-400 text-sm mb-2">SORT CAP</div>
                <div className="text-2xl font-bold">57,000</div>
              </div>
              
              <div className="p-6 bg-white/5">
                <div className="text-gray-400 text-sm mb-2">RASED</div>
                <div className="text-2xl font-bold">5,723 COIN</div>
              </div>
              
              <div className="p-6 bg-white/5">
                <div className="text-gray-400 text-sm mb-2">HARD CAP</div>
                <div className="text-2xl font-bold">2,500,000</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-10">
              <div className="h-3 bg-white/10 mb-2">
                <div className="h-full bg-gradient-primary w-3/4"></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="gradient-text font-bold">75% Complete</span>
                <span className="text-gray-400">8,500 ETH Raised</span>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="mb-10">
              <div className="text-gray-400 text-sm mb-5">Token sale ends in:</div>
              <div className="flex space-x-4">
                {[
                  { value: '48', label: 'DAYS' },
                  { value: '15', label: 'HOURS' },
                  { value: '57', label: 'MINUTES' },
                  { value: '30', label: 'SECONDS' }
                ].map((item, index) => (
                  <div key={index} className="flex-1 text-center">
                    <div className="text-3xl font-black mb-2">{item.value}</div>
                    <div className="text-gray-400 text-xs">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex items-center justify-center">
              <button className="gradient-button px-10 py-4 text-white font-bold text-lg">
                REGISTER & BUY TOKEN
              </button>
            </div>
          </div>

          {/* Right Card - Sales Information - EXACT FROM IMAGE */}
          <div className="glass-card p-10">
            <h1 className="text-[32px] font-black mb-8">Sales information</h1>
            
            <div className="space-y-6">
              {[
                { label: 'PUBLIC SALES START IN', value: 'JANUARY 01, 2025' },
                { label: 'SALE ENDS', value: 'DECEMBER 30, 2026' },
                { label: 'TOKEN SUPPLY', value: '499,000,000' },
                { label: 'T. ALLOCATED FOR ICO', value: '299,000,000' },
                { label: 'HARD CAP', value: 'JANUARY 01, 2025' },
                { label: 'SOFT CAP', value: 'JANUARY 01, 2025' },
                { label: 'TOKEN VALUE', value: 'JANUARY 01, 2025' },
                { label: 'ACCEPTED', value: 'ETH, BTC, SHIV, CRT' }
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div className="text-gray-400 font-medium">{item.label}</div>
                  <div className="text-white font-bold text-right">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Currency Logos */}
            <div className="mt-10 flex justify-center space-x-6">
              {['ETH', 'BTC', 'SHIV', 'CRT'].map((currency) => (
                <div key={currency} className="flex flex-col items-center">
                  <div className="w-16 h-16 mb-2 bg-gradient-primary/20 flex items-center justify-center">
                    <span className="text-xl font-bold">{currency.charAt(0)}</span>
                  </div>
                  <span className="text-sm font-medium">{currency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenSales;