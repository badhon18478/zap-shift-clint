import React from 'react';
import {
  Truck,
  Shield,
  Headphones,
  MapPin,
  Package,
  Phone,
} from 'lucide-react';
import featureImage1 from '../../assets/live-tracking.png';
import featureImage2 from '../../assets/safe-delivery.png';
import featureImage3 from '../../assets/safe-delivery.png';

const Feature = () => {
  return (
    <section className="bg-gray-50 py-16 mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {[
          {
            title: 'Live Parcel Tracking',
            desc: 'Track your parcel in real-time with our advanced GPS tracking system. Get notifications at every step.',
            img: featureImage1,
          },
          {
            title: '100% Safe Delivery',
            desc: 'We ensure your parcels are handled with care and delivered safely to your doorstep with full insurance coverage.',
            img: featureImage2,
          },
          {
            title: '24/7 Call Center Support',
            desc: 'Our dedicated support team is available round the clock to assist you with any queries or concerns.',
            img: featureImage3,
          },
        ].map((feature, idx) => (
          <div key={idx} className="grid md:grid-cols-2 gap-8 items-center">
            <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <img className="mx-auto" src={feature.img} alt="" />
                <svg
                  className="w-16 h-16 mb-4 mx-auto"
                  viewBox="0 0 80 80"
                  fill="none"
                >
                  <circle cx="40" cy="40" r="35" fill="#ecfccb" />
                  <path
                    d="M25 40 L35 50 L55 30"
                    stroke="#1f2937"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
