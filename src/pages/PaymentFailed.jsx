// pages/PaymentFailed.jsx - FULL VERSION
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  XCircle,
  RefreshCw,
  CreditCard,
  ArrowLeft,
  AlertTriangle,
  Home,
  Phone,
  Mail,
  MessageCircle,
} from 'lucide-react';

const PaymentFailed = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    // Go back to payment page or try again
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/dashboard/my-parcels');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/dashboard/my-parcels')}
          className="flex items-center gap-2 text-gray-600 hover:text-red-600"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Parcels
        </button>
      </div>

      {/* Failed Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4 md:mb-0"
              >
                <XCircle className="w-10 h-10 text-white" />
              </motion.div>
            </div>
            <div className="text-center md:text-right">
              <h1 className="text-3xl font-bold mb-2">Payment Failed</h1>
              <p className="text-lg text-red-100">
                We couldn't process your payment
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Error Message */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Payment Declined
                </h3>
                <p className="text-gray-600">
                  Your transaction could not be completed at this time.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Common Issues:
                </h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-300 rounded-full"></div>
                    Insufficient funds
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-300 rounded-full"></div>
                    Card declined by bank
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-300 rounded-full"></div>
                    Incorrect card details
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-300 rounded-full"></div>
                    Network connectivity issues
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  Quick Solutions:
                </h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-300 rounded-full"></div>
                    Check card balance
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-300 rounded-full"></div>
                    Verify card information
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-300 rounded-full"></div>
                    Try different payment method
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-300 rounded-full"></div>
                    Contact your bank
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={handleRetry}
              className="flex flex-col items-center p-6 bg-red-100 text-red-700 rounded-2xl hover:bg-red-200 transition-colors group"
            >
              <div className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-300 transition-colors">
                <RefreshCw className="w-8 h-8" />
              </div>
              <span className="font-bold text-lg mb-2">Try Again</span>
              <p className="text-sm text-center">Retry with same details</p>
            </button>

            <Link
              to="/dashboard/my-parcels"
              className="flex flex-col items-center p-6 bg-blue-100 text-blue-700 rounded-2xl hover:bg-blue-200 transition-colors group"
            >
              <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-300 transition-colors">
                <CreditCard className="w-8 h-8" />
              </div>
              <span className="font-bold text-lg mb-2">My Parcels</span>
              <p className="text-sm text-center">View your parcels</p>
            </Link>

            <Link
              to="/dashboard"
              className="flex flex-col items-center p-6 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors group"
            >
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-gray-300 transition-colors">
                <Home className="w-8 h-8" />
              </div>
              <span className="font-bold text-lg mb-2">Dashboard</span>
              <p className="text-sm text-center">Return to dashboard</p>
            </Link>
          </div>

          {/* Support Section */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Need Immediate Assistance?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-5 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
                <p className="text-gray-600 text-sm">+880 1234-567890</p>
                <p className="text-gray-500 text-xs mt-1">24/7 Available</p>
              </div>

              <div className="bg-white rounded-xl p-5 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Mail className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Email Us</h4>
                <p className="text-gray-600 text-sm">support@zapshift.com</p>
                <p className="text-gray-500 text-xs mt-1">
                  Response within 1 hour
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Live Chat</h4>
                <p className="text-gray-600 text-sm">Available on website</p>
                <p className="text-gray-500 text-xs mt-1">Instant support</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-orange-200">
              <p className="text-center text-gray-600">
                <span className="font-semibold">Note:</span> Your parcel is
                saved in your dashboard. You can complete the payment within 48
                hours.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm md:text-base">
              Having trouble? Our support team is here to help 24/7.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleRetry}
                className="px-5 py-2.5 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors"
              >
                Retry Payment
              </button>
              <Link
                to="/dashboard/my-parcels"
                className="px-5 py-2.5 bg-white text-red-600 font-semibold rounded-xl border-2 border-red-500 hover:bg-red-50 transition-colors"
              >
                View Parcels
              </Link>
              <Link
                to="/send-parcel"
                className="px-5 py-2.5 bg-gray-800 text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors"
              >
                Send New Parcel
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* FAQ Section */}
      <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          <div className="border-b border-gray-200 pb-4">
            <h4 className="font-semibold text-gray-900">
              Will my parcel be cancelled?
            </h4>
            <p className="text-gray-600 mt-1">
              No, your parcel will remain in your dashboard. You have 48 hours
              to complete the payment before it's automatically cancelled.
            </p>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <h4 className="font-semibold text-gray-900">
              Can I use a different payment method?
            </h4>
            <p className="text-gray-600 mt-1">
              Yes, when you retry payment, you can select a different card or
              payment method. We accept all major credit/debit cards.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              Is my card information safe?
            </h4>
            <p className="text-gray-600 mt-1">
              Absolutely! We use Stripe for secure payment processing. We never
              store your card details on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
