import React from 'react';

const OurService = () => {
  return (
    <div>
      <section id="services" className="bg-teal-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Our Services
          </h2>
          <p className="text-center text-teal-200 mb-12 max-w-2xl mx-auto">
            We provide comprehensive delivery solutions tailored to your needs
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Express & Standard Delivery', bg: 'bg-pink-100' },
              { title: 'Nationwide Delivery', bg: 'bg-pink-100' },
              { title: 'Additional Helpers', bg: 'bg-pink-100' },
              { title: 'Cash on Parcel Delivery', bg: 'bg-pink-100' },
              {
                title: 'Corporate Delivery / Contract Logistics',
                bg: 'bg-pink-100',
              },
              { title: 'Parcel Return', bg: 'bg-pink-100' },
            ].map((service, idx) => (
              <div
                key={idx}
                className={`${service.bg} rounded-2xl p-8 text-center hover:scale-105 transition hover:bg-lime-300`}
              >
                <div className="text-4xl mb-4">📦</div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-700">
                  Professional and reliable service for all your delivery needs
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurService;
