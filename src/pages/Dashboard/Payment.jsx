import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Loader2,
  Shield,
  Lock,
  Clock,
  DollarSign,
  Package,
  Truck,
  MapPin,
} from 'lucide-react';
import Swal from 'sweetalert2';

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  // Use useQuery instead of useQueries
  const {
    data: parcel,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['parcel', id],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get(`/parcels/${id}`);
        return res.data;
      } catch (error) {
        console.error('Error fetching parcel:', error);
        throw error;
      }
    },
    enabled: !!id,
  });

  const handlePayment = async () => {
    if (!parcel) return;

    setProcessing(true);
    try {
      // Create payment data
      const paymentData = {
        parcelId: id,
        amount: parcel.cost,
        method: paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      // Process payment
      const res = await axiosSecure.post(
        '/payment-checkout-session ',
        paymentData
      );

      // Update parcel status
      await axiosSecure.patch(`/parcels/${id}`, {
        paymentStatus: 'paid',
        paidAt: new Date().toISOString(),
      });

      Swal.fire({
        title: 'Payment Successful!',
        text: 'Your payment has been processed successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
      }).then(() => {
        navigate('/dashboard/my-parcels');
      });
    } catch (error) {
      console.error('Payment error:', error);
      Swal.fire({
        title: 'Payment Failed',
        text:
          error.response?.data?.message ||
          'Something went wrong with the payment',
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    } finally {
      setProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
        />
      </div>
    );
  }

  if (error || !parcel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center p-8">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Parcel Not Found
          </h3>
          <p className="text-gray-600 mb-6">
            The parcel you're trying to pay for doesn't exist or you don't have
            access to it.
          </p>
          <button
            onClick={() => navigate('/dashboard/my-parcels')}
            className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
          >
            Back to Parcels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard/my-parcels')}
            className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Parcels
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Complete Payment
              </h1>
              <p className="text-gray-600">
                Pay for: {parcel.parcelName || 'Unnamed Parcel'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-xl">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Secure Payment</p>
                <p className="text-sm text-gray-500">SSL Encrypted</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Select Payment Method
              </h2>

              <div className="space-y-4 mb-6">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-4 border-2 rounded-xl text-left transition-all ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        paymentMethod === 'card'
                          ? 'bg-primary/10'
                          : 'bg-gray-100'
                      }`}
                    >
                      <CreditCard
                        className={`w-6 h-6 ${
                          paymentMethod === 'card'
                            ? 'text-primary'
                            : 'text-gray-600'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Credit/Debit Card
                      </p>
                      <p className="text-sm text-gray-500">
                        Pay with Visa, Mastercard
                      </p>
                    </div>
                    {paymentMethod === 'card' && (
                      <CheckCircle className="w-6 h-6 text-primary ml-auto" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('mobile')}
                  className={`w-full p-4 border-2 rounded-xl text-left transition-all ${
                    paymentMethod === 'mobile'
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        paymentMethod === 'mobile'
                          ? 'bg-primary/10'
                          : 'bg-gray-100'
                      }`}
                    >
                      <DollarSign
                        className={`w-6 h-6 ${
                          paymentMethod === 'mobile'
                            ? 'text-primary'
                            : 'text-gray-600'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Mobile Banking
                      </p>
                      <p className="text-sm text-gray-500">
                        bKash, Nagad, Rocket
                      </p>
                    </div>
                    {paymentMethod === 'mobile' && (
                      <CheckCircle className="w-6 h-6 text-primary ml-auto" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`w-full p-4 border-2 rounded-xl text-left transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        paymentMethod === 'cash'
                          ? 'bg-primary/10'
                          : 'bg-gray-100'
                      }`}
                    >
                      <DollarSign
                        className={`w-6 h-6 ${
                          paymentMethod === 'cash'
                            ? 'text-primary'
                            : 'text-gray-600'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Cash on Delivery
                      </p>
                      <p className="text-sm text-gray-500">
                        Pay when parcel is delivered
                      </p>
                    </div>
                    {paymentMethod === 'cash' && (
                      <CheckCircle className="w-6 h-6 text-primary ml-auto" />
                    )}
                  </div>
                </button>
              </div>

              <button
                onClick={handlePayment}
                disabled={processing}
                className="w-full py-4 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Pay ৳${parcel.cost || 0}`
                )}
              </button>

              {/* Security Note */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <p className="text-sm text-gray-600">
                    Your payment is secured with 256-bit SSL encryption. We
                    never store your card details.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary to-lime-500 rounded-2xl shadow-xl p-6 text-white"
            >
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8">
                {/* Parcel Info */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Package className="w-5 h-5" />
                    <div>
                      <p className="font-semibold">
                        {parcel.parcelName || 'Unnamed Parcel'}
                      </p>
                      <p className="text-sm text-white/80">
                        #{parcel.trackingId || 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">
                        From: {parcel.senderDistrict || 'Unknown'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      <span className="text-sm">
                        To: {parcel.receiverDistrict || 'Unknown'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span className="text-sm">
                        Weight: {parcel.parcelWeight || 0} kg
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-white/20">
                    <span>Parcel Cost</span>
                    <span className="font-semibold">৳{parcel.cost || 0}</span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b border-white/20">
                    <span>Delivery Fee</span>
                    <span className="font-semibold">
                      ৳{Math.round(parcel.cost * 0.1) || 0}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xl font-bold pt-3">
                    <span>Total Amount</span>
                    <span>৳{Math.round(parcel.cost * 1.1) || 0}</span>
                  </div>
                </div>
              </div>

              {/* Security Features */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5" />
                  <span className="text-sm">256-bit SSL Encryption</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm">PCI DSS Compliant</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm">Instant Confirmation</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
