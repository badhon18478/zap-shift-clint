import React from 'react';

const HowItWork = () => {
  return (
    <div>
      <section id="how-it-works" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '📦',
                title: 'Booking Pick-Up & Drop',
                desc: 'Schedule pickup with just a few clicks from your location',
              },
              {
                icon: '💰',
                title: 'Cash On Delivery',
                desc: 'Pay when you receive your parcel safely',
              },
              {
                icon: '🔗',
                title: 'Barcode Link',
                desc: 'Track your parcel with unique barcode scanning',
              },
              {
                icon: '📍',
                title: 'Tracking FULL Categories',
                desc: 'Complete visibility of your parcel journey',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWork;
