// src/components/MultiDevice.jsx
import React, { useState } from 'react';

const MultiDevice = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    {
      question: 'How does blockchain ensure transaction security?',
      answer: 'Once a transaction is recorded in a block and added to the blockchain, it cannot be altered without consensus from the network, ensuring data integrity. Ensure that all participants agree on the validity of transactions before they are added to the blockchain.'
    },
    {
      question: 'How do you store cryptocurrencies securely?',
      answer: 'Cryptocurrencies are stored in digital wallets with private keys. Hardware wallets provide the highest security by keeping private keys offline, while software wallets offer convenience with proper security measures.'
    },
    {
      question: 'How does blockchain prevent double spending?',
      answer: 'Blockchain uses consensus mechanisms like Proof of Work or Proof of Stake to validate transactions, ensuring each digital token can only be spent once by verifying transactions across the distributed network.'
    }
  ];

  const platforms = [
    { icon: '🍎', name: 'iOS', status: 'Available Now' },
    { icon: '🤖', name: 'Android', status: 'Available Now' },
    { icon: '💻', name: 'PC', status: 'Download Now' },
    { icon: '🌐', name: 'Web', status: 'Access Now' }
  ];

  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Available Platform */}
          <div>
            {/* Section Header */}
            <div className="mb-12">
              <h1 className="text-[48px] font-black mb-6">AVAILABLE PLATFORM</h1>
              <h2 className="text-[32px] font-bold mb-6">Our Iconic is available in multi-device</h2>
              <p className="text-gray-400 text-lg">
                Try it now for free on iOS, Android, PC, Web - whatever your flavor, we've got you covered.
              </p>
            </div>

            {/* Platforms Grid */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              {platforms.map((platform, index) => (
                <div 
                  key={index} 
                  className="glass-card p-8 text-center hover:bg-white/[0.06] transition-colors group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {platform.icon}
                  </div>
                  <div className="text-2xl font-bold mb-3">{platform.name}</div>
                  <div className="text-green-400 font-medium">{platform.status}</div>
                  <div className="mt-4">
                    <div className="w-full h-1 bg-white/10">
                      <div className="h-full bg-gradient-primary"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Stats */}
            <div className="glass-card p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">500K+</div>
                  <div className="text-gray-400">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">4.8★</div>
                  <div className="text-gray-400">Average Rating</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full mt-8 gradient-button py-6 text-white font-bold text-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300">
              Download Now For Free
            </button>
          </div>

          {/* Right Side - FAQ */}
          <div>
            {/* FAQ Header */}
            <div className="mb-12">
              <h3 className="text-[32px] font-bold mb-6">Frequently Asked Questions</h3>
              <p className="text-gray-400 text-lg">
                Get answers to common questions about our platform and blockchain technology.
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="glass-card overflow-hidden hover:bg-white/[0.06] transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full p-8 text-left flex justify-between items-center group"
                  >
                    <span className="text-xl font-bold group-hover:gradient-text transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center bg-white/5 group-hover:bg-gradient-primary/20 transition-colors">
                      <span className="text-xl gradient-text font-bold">
                        {activeFaq === index ? '−' : '+'}
                      </span>
                    </div>
                  </button>
                  
                  <div 
                    className={`px-8 overflow-hidden transition-all duration-500 ${
                      activeFaq === index ? 'max-h-96 pb-8' : 'max-h-0'
                    }`}
                  >
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-gray-400 text-lg">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional FAQ Items (Repeated as per your image) */}
            <div className="mt-8 space-y-4">
              {[
                'How does blockchain ensure transaction security?',
                'How does blockchain ensure transaction security?'
              ].map((question, index) => (
                <div key={index} className="glass-card p-8 hover:bg-white/[0.06] transition-colors cursor-pointer group">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold group-hover:gradient-text transition-colors">
                      {question}
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center bg-white/5 group-hover:bg-gradient-primary/20 transition-colors">
                      <span className="text-xl gradient-text font-bold">+</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              <div className="glass-card p-6 text-center">
                <div className="text-2xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-2xl font-bold gradient-text mb-2">1H</div>
                <div className="text-sm text-gray-400">Avg Response</div>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-2xl font-bold gradient-text mb-2">98%</div>
                <div className="text-sm text-gray-400">Solved</div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="mt-8 glass-card p-8 text-center">
              <div className="text-xl font-bold mb-4">Still have questions?</div>
              <button className="gradient-border px-8 py-4 text-white font-bold text-lg hover:bg-gradient-primary/10 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>

        {/* Device Compatibility */}
        <div className="mt-20 glass-card p-10">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold mb-4">Compatible With All Major Platforms</h3>
            <p className="text-gray-400">Seamless experience across all your devices</p>
          </div>
          
          <div className="flex justify-center items-center space-x-12">
            {[
              { name: 'Windows 10/11', icon: '🪟' },
              { name: 'macOS', icon: '🍎' },
              { name: 'Linux', icon: '🐧' },
              { name: 'iOS 14+', icon: '📱' },
              { name: 'Android 8+', icon: '🤖' }
            ].map((os, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{os.icon}</div>
                <div className="font-medium">{os.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultiDevice;