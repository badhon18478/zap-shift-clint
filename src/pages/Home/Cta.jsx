import React from 'react';
import bgPng from '../../assets/be-a-merchant-bg.png';
const Cta = () => {
  return (
    <div>
      <section
        className="bg-teal-900 py-16"
        style={{
          backgroundImage: `url(${bgPng})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <svg
              className="absolute top-0 right-0 w-32 h-32 opacity-20"
              viewBox="0 0 100 100"
            >
              <path
                d="M20 20 L80 20 L80 80 L20 80 Z"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <h2 className="text-4xl font-bold text-white mb-4">
              Merchant and Customer Satisfaction is Our First Priority
            </h2>
            <p className="text-teal-200 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us with their
              deliveries every day
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-full transition">
                Become a Merchant
              </button>
              <button className="px-8 py-3 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-full transition">
                Join with Sameday Carina
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cta;
