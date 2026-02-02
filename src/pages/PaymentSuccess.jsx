// pages/PaymentSuccess.jsx - FULL VERSION
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Package,
  Download,
  Share2,
  Mail,
  ArrowLeft,
  Printer,
  MapPin,
  CreditCard,
  ShieldCheck,
  Truck,
  Home,
  Clock,
  Calendar,
} from 'lucide-react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../hooks/useAxiosSecure';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      verifyPayment();
    } else {
      Swal.fire({
        title: 'Invalid Session',
        text: 'No payment session found',
        icon: 'error',
      }).then(() => {
        navigate('/dashboard/my-parcels');
      });
    }
  }, [sessionId, navigate]);

  const verifyPayment = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.patch(
        `/payment-success?session_id=${sessionId}`
      );

      if (res.data.success) {
        setPaymentInfo(res.data);

        Swal.fire({
          title: 'Payment Successful!',
          text: 'Your payment has been processed successfully.',
          icon: 'success',
          timer: 3000,
        });
      } else {
        throw new Error('Payment verification failed');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      Swal.fire({
        title: 'Payment Verification Failed',
        text: 'Could not verify your payment. Please contact support.',
        icon: 'error',
      }).then(() => {
        navigate('/dashboard/payment-failed');
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = () => {
    const receiptContent = `
      PAYMENT RECEIPT - ZapShift
      ==========================
      
      Transaction ID: ${paymentInfo?.transactionId || 'N/A'}
      Date: ${new Date().toLocaleDateString()}
      Time: ${new Date().toLocaleTimeString()}
      
      Payment Details:
      ----------------
      Amount: Paid Successfully
      Payment Method: Stripe
      Status: Paid
      Tracking ID: ${paymentInfo?.trackingId || 'N/A'}
      
      Thank you for choosing ZapShift!
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${paymentInfo?.transactionId || Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    Swal.fire({
      title: 'Receipt Downloaded!',
      text: 'Your payment receipt has been downloaded.',
      icon: 'success',
      timer: 2000,
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Payment Successful - ZapShift',
        text: 'I just completed a payment for parcel delivery.',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      Swal.fire({
        title: 'Link Copied!',
        text: 'Payment success link copied to clipboard.',
        icon: 'success',
        timer: 2000,
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full mx-auto mb-6"
          />
          <h3 className="text-2xl font-bold text-gray-900">
            Verifying Payment...
          </h3>
          <p className="text-gray-600 mt-2">
            Please wait while we confirm your payment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/dashboard/my-parcels')}
          className="flex items-center gap-2 text-gray-600 hover:text-emerald-600"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Parcels
        </button>
      </div>

      {/* Success Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4 md:mb-0"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
            </div>
            <div className="text-center md:text-right">
              <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
              <p className="text-lg text-emerald-100">
                Your payment has been processed successfully
              </p>
              {paymentInfo?.transactionId && (
                <p className="text-sm mt-2 bg-white/20 px-3 py-1 rounded-full inline-block">
                  TXN: {paymentInfo.transactionId.slice(0, 20)}...
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            <button
              onClick={handleDownloadReceipt}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Receipt
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <Link
              to="/dashboard/my-parcels"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <Truck className="w-4 h-4" />
              Track Parcel
            </Link>
          </div>

          {/* Payment Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Transaction Info */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-emerald-500" />
                Transaction Details
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Transaction ID</p>
                  <p className="font-mono font-bold text-gray-900 break-all">
                    {paymentInfo?.transactionId || 'N/A'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Paid Successfully
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Method</p>
                    <p className="font-medium text-gray-900">Stripe</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date & Time</p>
                  <p className="font-medium text-gray-900">
                    {new Date().toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Parcel Info */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-6 h-6 text-emerald-500" />
                Parcel Information
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Tracking ID</p>
                  <p className="text-lg font-bold text-gray-900">
                    #{paymentInfo?.trackingId || 'ZS-TRACK-12345'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Delivery Status</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      <Clock className="w-4 h-4 mr-1" />
                      Processing
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Status</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Paid
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>Delivery address confirmed</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Estimated delivery: 2-3 business days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              What's Next?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                  <Mail className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-bold text-gray-900">Confirmation Email</h4>
                <p className="text-sm text-gray-600">
                  Receipt sent to your email
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900">Track Shipment</h4>
                <p className="text-sm text-gray-600">
                  Use tracking ID to monitor
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                  <Package className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900">Send More</h4>
                <p className="text-sm text-gray-600">Create new shipment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600">
              Need help? Contact support@zapshift.com
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dashboard/my-parcels"
                className="px-5 py-2.5 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-colors"
              >
                View My Parcels
              </Link>
              <Link
                to="/send-parcel"
                className="px-5 py-2.5 bg-white text-emerald-600 font-semibold rounded-xl border-2 border-emerald-500 hover:bg-emerald-50 transition-colors"
              >
                Send New Parcel
              </Link>
              <Link
                to="/dashboard"
                className="px-5 py-2.5 bg-gray-800 text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                Dashboard Home
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
