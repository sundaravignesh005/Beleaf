import React, { useState } from 'react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What is Iconic and how does it work?',
      answer: 'Iconic is a revolutionary blockchain platform that combines security, scalability, and smart contract functionality to create a comprehensive decentralized finance ecosystem.'
    },
    {
      question: 'How can I participate in the token sale?',
      answer: 'You can participate by connecting your wallet to our platform during the sale period, selecting the amount you wish to purchase, and completing the transaction with supported cryptocurrencies.'
    },
    {
      question: 'Which wallets are supported?',
      answer: 'We support MetaMask, Trust Wallet, Coinbase Wallet, and other Web3-compatible wallets. Always ensure you\'re using the latest version for security.'
    },
    {
      question: 'What is the token utility?',
      answer: 'Our token serves multiple purposes including governance voting, staking rewards, transaction fee discounts, and access to premium platform features.'
    },
    {
      question: 'When will tokens be distributed?',
      answer: 'Tokens will be distributed immediately after the token sale concludes. You\'ll be able to claim them directly from our platform dashboard.'
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400 text-lg">Find answers to common questions about our platform and token sale</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="glass-card overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full px-10 py-8 text-left flex justify-between items-center group"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="text-xl font-semibold group-hover:gradient-text transition-all duration-300">
                  {faq.question}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-gradient-primary/20 transition-all duration-300">
                  <span className="text-xl gradient-text font-bold">
                    {activeIndex === index ? '−' : '+'}
                  </span>
                </div>
              </button>
              
              <div 
                className={`px-10 overflow-hidden transition-all duration-500 ${
                  activeIndex === index ? 'max-h-96 pb-8' : 'max-h-0'
                }`}
              >
                <div className="pt-4 border-t border-white/10">
                  <p className="text-gray-400 text-lg">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;