// FAQ.jsx
import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      question: 'How do I send a parcel?',
      answer: 'Go to Send Parcel page, fill in the details and submit.',
    },
    {
      question: 'What are the delivery charges?',
      answer: 'Delivery charges vary based on weight, distance, and urgency.',
    },
    {
      question: 'How can I track my parcel?',
      answer:
        'You can track your parcel from the My Parcels page using the tracking ID.',
    },
    {
      question: 'What payment methods are accepted?',
      answer:
        'We accept credit/debit cards, mobile banking (bKash, Nagad), and cash on delivery.',
    },
    {
      question: 'What is the delivery time?',
      answer:
        'Delivery time depends on the destination. Usually 1-3 days within city, 3-7 days nationwide.',
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Frequently Asked Questions
      </h1>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-primary mb-2">
              {faq.question}
            </h3>
            <p className="text-gray-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
