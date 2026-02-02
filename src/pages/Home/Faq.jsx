import React, { useState } from 'react';

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: 'Can parcel pickup be overseas?',
      answer:
        'Yes, we offer international parcel pickup and delivery services across multiple countries. Contact our support team for specific locations.',
    },
    {
      question: 'I think I skipped one step; Is that affects delivery process?',
      answer:
        "Don't worry! Our system will guide you through any missed steps. You can also contact our 24/7 support team for assistance.",
    },
    {
      question: 'What delivery time span does this option?',
      answer:
        'We offer multiple delivery options ranging from same-day delivery to standard 3-5 business days, depending on your location and service choice.',
    },
    {
      question: 'Can I skip cash back for full delivery option?',
      answer:
        'Yes, you can choose to opt out of cashback rewards and select full delivery service at any time through your account settings.',
    },
    {
      question: 'Can the courier contact me when the parcel arrived?',
      answer:
        'Absolutely! Our couriers will contact you via phone or SMS when they arrive at your delivery location.',
    },
  ];
  return (
    <div>
      <section id="faq" className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Frequently Asked Question (FAQ)
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Find answers to common questions about our services
          </p>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 transform transition-transform ${
                      activeFaq === idx ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {activeFaq === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-full transition inline-flex items-center space-x-2">
              <span>See More FAQ</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;
