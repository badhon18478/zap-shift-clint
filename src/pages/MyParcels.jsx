import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
  RefreshCw,
  Search,
  ChevronDown,
  Eye,
  Download,
  AlertCircle,
  X,
  Pencil,
  Trash,
} from 'lucide-react';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import { FaAmazonPay } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Correct import
import useAxiosSecure from '../hooks/useAxiosSecure';
import useAuth from '../hooks/useAuth';
// import useAuth from '../hooks/useAuth';
// import useAxiosSecure from '../hooks/useAxiosSecure';

const MyParcels = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const handleDeleteParcel = parcelId => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(async result => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/parcels/${parcelId}`);
          Swal.fire('Deleted!', 'Your parcel has been deleted.', 'success');
          refetch();
        } catch (error) {
          Swal.fire(
            'Error!',
            error.response?.data?.message || 'Failed to delete parcel',
            'error'
          );
        }
      }
    });
  };
  const handlePayments = async parcel => {
    const paymentsInfo = {
      parcelId: parcel._id, // ✅ MUST
      parcelName: parcel.parcelName,
      cost: parcel.cost,
      senderEmail: user?.email, // ✅ MUST
    };

    const res = await axiosSecure.post(
      '/payment-checkout-session',
      paymentsInfo
    );

    window.location.href = res.data.url;
  };

  // Use React Query for data fetching
  const {
    data: parcelsData = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['parcels', user?.email],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get(`/parcels?email=${user?.email}`);

        // Handle different response formats
        if (res?.data) {
          if (Array.isArray(res.data)) {
            return res.data;
          } else if (res.data.data && Array.isArray(res.data.data)) {
            return res.data.data;
          } else if (res.data.parcels && Array.isArray(res.data.parcels)) {
            return res.data.parcels;
          }
        }

        return [];
      } catch (error) {
        console.error('Error fetching parcels:', error);
        Swal.fire({
          title: 'Error!',
          text: error.response?.data?.message || 'Failed to load parcels',
          icon: 'error',
          timer: 3000,
        });
        return [];
      }
    },
    enabled: !!user?.email,
  });

  // Ensure parcels is always an array
  const parcels = useMemo(() => {
    return Array.isArray(parcelsData) ? parcelsData : [];
  }, [parcelsData]);

  // Calculate statistics
  const stats = useMemo(
    () => ({
      total: parcels.length,
      pending: parcels.filter(p => p?.status?.toLowerCase() === 'pending')
        .length,
      inTransit: parcels.filter(
        p =>
          p?.status?.toLowerCase() === 'in-transit' ||
          p?.status?.toLowerCase() === 'in transit' ||
          p?.status?.toLowerCase() === 'intransit'
      ).length,
      delivered: parcels.filter(p => p?.status?.toLowerCase() === 'delivered')
        .length,
      cancelled: parcels.filter(p => p?.status?.toLowerCase() === 'cancelled')
        .length,
    }),
    [parcels]
  );

  // Filter and sort parcels
  const filteredParcels = useMemo(() => {
    if (!Array.isArray(parcels)) return [];

    let filtered = parcels.filter(parcel => {
      if (!parcel) return false;

      const matchesSearch =
        searchTerm === '' ||
        (parcel.parcelName?.toLowerCase() || '').includes(
          searchTerm.toLowerCase()
        ) ||
        (parcel.trackingId?.toLowerCase() || '').includes(
          searchTerm.toLowerCase()
        ) ||
        (parcel.senderDistrict?.toLowerCase() || '').includes(
          searchTerm.toLowerCase()
        ) ||
        (parcel.receiverDistrict?.toLowerCase() || '').includes(
          searchTerm.toLowerCase()
        );

      const parcelStatus = parcel.status?.toLowerCase() || '';
      let matchesFilter = false;

      if (filter === 'all') {
        matchesFilter = true;
      } else if (filter === 'in-transit') {
        matchesFilter =
          parcelStatus === 'in-transit' ||
          parcelStatus === 'in transit' ||
          parcelStatus === 'intransit';
      } else {
        matchesFilter = parcelStatus === filter.toLowerCase();
      }

      return matchesSearch && matchesFilter;
    });

    // Sort logic
    switch (sortBy) {
      case 'latest':
        return filtered.sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
      case 'oldest':
        return filtered.sort(
          (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
        );
      case 'cost-high':
        return filtered.sort((a, b) => (b.cost || 0) - (a.cost || 0));
      case 'cost-low':
        return filtered.sort((a, b) => (a.cost || 0) - (b.cost || 0));
      default:
        return filtered;
    }
  }, [parcels, filter, searchTerm, sortBy]);

  const getStatusColor = status => {
    const statusLower = status?.toLowerCase() || '';
    switch (statusLower) {
      case 'delivered':
        return 'bg-gradient-to-r from-emerald-500 to-green-500 text-white';
      case 'in-transit':
      case 'in transit':
      case 'intransit':
        return 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white';
      case 'pending':
        return 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white';
      case 'cancelled':
        return 'bg-gradient-to-r from-red-500 to-rose-500 text-white';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
    }
  };

  const getStatusIcon = status => {
    const statusLower = status?.toLowerCase() || '';
    switch (statusLower) {
      case 'delivered':
        return CheckCircle;
      case 'in-transit':
      case 'in transit':
      case 'intransit':
        return Truck;
      case 'pending':
        return Clock;
      case 'cancelled':
        return XCircle;
      default:
        return Clock;
    }
  };

  const handleViewDetails = parcel => {
    setSelectedParcel(parcel);
    setShowDetailsModal(true);
  };

  const handleTrackParcel = parcel => {
    Swal.fire({
      title: `Track Parcel #${parcel.trackingId}`,
      html: `
        <div class="text-left">
          <p class="mb-2"><strong>Status:</strong> ${
            parcel.status || 'Unknown'
          }</p>
          <p class="mb-2"><strong>Current Location:</strong> ${
            parcel.currentLocation || 'Not available'
          }</p>
          <p class="mb-2"><strong>Last Updated:</strong> ${new Date(
            parcel.updatedAt || Date.now()
          ).toLocaleString()}</p>
          <p><strong>Estimated Delivery:</strong> ${
            parcel.estimatedDelivery || 'Not specified'
          }</p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'OK',
    });
  };

  const handleExportData = async () => {
    if (filteredParcels.length === 0) {
      Swal.fire('No Data!', 'There is no data to export', 'info');
      return;
    }

    setExportLoading(true);
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 1000));

      const csvContent = [
        [
          'Parcel Name',
          'Tracking ID',
          'Status',
          'Sender',
          'Receiver',
          'Cost',
          'Weight',
          'Date',
        ],
        ...filteredParcels.map(p => [
          p.parcelName || 'N/A',
          p.trackingId || 'N/A',
          p.status || 'Unknown',
          `${p.senderDistrict || 'Unknown'}, ${p.senderRegion || 'Unknown'}`,
          `${p.receiverDistrict || 'Unknown'}, ${
            p.receiverRegion || 'Unknown'
          }`,
          `${p.cost || 0}৳`,
          `${p.parcelWeight || 0}kg`,
          p.createdAt ? new Date(p.createdAt).toLocaleDateString() : 'N/A',
        ]),
      ]
        .map(row => row.join(','))
        .join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `my-parcels-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      Swal.fire({
        title: 'Success!',
        text: 'Data exported successfully',
        icon: 'success',
        timer: 2000,
      });
    } catch (error) {
      Swal.fire('Error!', 'Failed to export data', 'error');
    } finally {
      setExportLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-purple-50/30 to-lime-50/30">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Failed to load parcels
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Please try again later
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => refetch()}
            className="px-6 py-3 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg"
          >
            Retry
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-purple-600 to-lime-500 bg-clip-text text-transparent mb-2 md:mb-3">
              My Parcels
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              Track all your shipments in one place
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => refetch()}
              className="flex items-center justify-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <RefreshCw className="w-4 h-4 md:w-5 md:h-5" />
              Refresh
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExportData}
              disabled={exportLoading || filteredParcels.length === 0}
              className="flex items-center justify-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {exportLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 md:w-5 md:h-5" />
                  Export
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          {[
            {
              label: 'Total',
              value: stats.total,
              icon: Package,
              color: 'from-blue-500 to-indigo-500',
            },
            {
              label: 'Pending',
              value: stats.pending,
              icon: Clock,
              color: 'from-yellow-500 to-amber-500',
            },
            {
              label: 'In Transit',
              value: stats.inTransit,
              icon: Truck,
              color: 'from-blue-500 to-cyan-500',
            },
            {
              label: 'Delivered',
              value: stats.delivered,
              icon: CheckCircle,
              color: 'from-emerald-500 to-green-500',
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 border border-white/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 md:hover:-translate-y-2"
              >
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div
                    className={`p-2 md:p-3 rounded-xl md:rounded-2xl bg-gradient-to-r ${stat.color} shadow-lg`}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full group-hover:bg-primary transition-colors" />
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm font-medium uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 border border-white/50 dark:border-gray-700/50 mb-6 md:mb-8 shadow-xl">
          <div className="flex flex-col lg:flex-row gap-4 items-center lg:items-stretch">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search parcels..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-gray-800 dark:text-gray-200 text-sm md:text-base"
              />
            </div>

            {/* Filter and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              {/* Filter Dropdown */}
              <div className="relative flex-1 sm:flex-none">
                <select
                  value={filter}
                  onChange={e => setFilter(e.target.value)}
                  className="w-full px-4 md:px-6 py-3 md:py-4 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent appearance-none cursor-pointer text-gray-800 dark:text-gray-200 text-sm md:text-base"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-transit">In Transit</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <ChevronDown className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400 pointer-events-none" />
              </div>

              {/* Sort Dropdown */}
              <div className="relative flex-1 sm:flex-none">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="w-full px-4 md:px-6 py-3 md:py-4 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent appearance-none cursor-pointer text-gray-800 dark:text-gray-200 text-sm md:text-base"
                >
                  <option value="latest">Latest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="cost-high">Cost: High to Low</option>
                  <option value="cost-low">Cost: Low to High</option>
                </select>
                <ChevronDown className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Parcels Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl md:rounded-3xl border border-white/50 dark:border-gray-700/50 shadow-xl overflow-hidden"
        >
          {filteredParcels.length === 0 ? (
            <div className="text-center py-12 md:py-16 lg:py-24">
              <Package className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 text-gray-400 mx-auto mb-4 md:mb-6 lg:mb-8" />
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No parcels found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 md:mb-8 px-4">
                {parcels.length === 0
                  ? "You haven't created any parcels yet"
                  : 'Try adjusting your search or filter'}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 md:px-8 py-2 md:py-3 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all text-sm md:text-base"
                onClick={() => refetch()}
              >
                Refresh Parcels
              </motion.button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gradient-to-r from-primary/10 to-lime-500/10">
                  <tr>
                    <th className="px-4 md:px-6 lg:px-8 py-4 md:py-6 text-left text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Parcel
                    </th>
                    <th className="px-4 md:px-6 py-4 md:py-6 text-left text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 md:px-6 py-4 md:py-6 text-left text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                      From → To
                    </th>
                    <th className="px-4 md:px-6 py-4 md:py-6 text-right text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Cost
                    </th>
                    <th className="px-4 md:px-6 py-4 md:py-6 text-right text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Payment
                    </th>
                    <th className="px-4 md:px-6 py-4 md:py-6 text-right text-xs md:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  <AnimatePresence>
                    {filteredParcels.map((parcel, index) => {
                      const StatusIcon = getStatusIcon(parcel.status);
                      return (
                        <motion.tr
                          key={parcel._id || index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.03 }}
                          className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors group"
                        >
                          <td className="px-4 md:px-6 lg:px-8 py-4 md:py-6">
                            <div className="flex items-center space-x-3 md:space-x-4">
                              <div className="p-2 md:p-3 bg-gradient-to-r from-primary/20 to-lime-500/20 rounded-xl md:rounded-2xl">
                                <Package className="w-4 h-4 md:w-6 md:h-6 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                                  {parcel.parcelName || 'Unnamed Parcel'}
                                </p>
                                <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm">
                                  #{parcel.trackingId || 'N/A'}
                                </p>
                                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                                  {parcel.parcelType || 'Standard'}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-6">
                            <div
                              className={`inline-flex items-center px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold ${getStatusColor(
                                parcel.status
                              )} shadow-md`}
                            >
                              <StatusIcon className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                              {parcel.status?.replace('-', ' ') || 'Unknown'}
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-6 hidden lg:table-cell">
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">
                                {parcel.senderDistrict || 'Unknown'}
                              </p>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                <MapPin className="w-3 h-3 mr-1" />
                                <span className="truncate">
                                  {parcel.senderRegion || 'Unknown'}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                ↓
                              </p>
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">
                                {parcel.receiverDistrict || 'Unknown'}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-6 text-right">
                            <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                              {parcel.cost || 0}৳
                            </p>
                            <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm">
                              {parcel.parcelWeight || 0} kg
                            </p>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-6 text-right">
                            <div className="flex justify-center">
                              {parcel.paymentStatus === 'paid' ? (
                                <div className="flex items-center gap-2 text-emerald-600">
                                  <CheckCircle className="w-5 h-5" />
                                  <span className="text-sm font-medium">
                                    Paid
                                  </span>
                                </div>
                              ) : (
                                <button
                                  onClick={() => handlePayments(parcel)}
                                  className="inline-block"
                                >
                                  <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="flex flex-col items-center"
                                  >
                                    {/* <FaAmazonPay className="w-8 h-8 text-red-500 hover:text-red-600 transition-colors" /> */}
                                    <span className=" btn btn-primary text-xs text-gray-600 mt-1 mx-auto">
                                      Pay Now
                                    </span>
                                  </motion.div>
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-6 text-right">
                            <div className="flex justify-end space-x-1 md:space-x-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleTrackParcel(parcel)}
                                className="p-1.5 md:p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg md:rounded-xl transition-all"
                                title="Track"
                              >
                                <Truck className="w-4 h-4 md:w-5 md:h-5" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleViewDetails(parcel)}
                                className="p-1.5 md:p-2 text-gray-400 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg md:rounded-xl transition-all"
                                title="Details"
                              >
                                <Eye className="w-4 h-4 md:w-5 md:h-5" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteParcel(parcel._id)}
                                className="p-1.5 md:p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg md:rounded-xl transition-all"
                                title="Delete"
                              >
                                <Trash className="w-4 h-4 md:w-5 md:h-5" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Summary */}
        {filteredParcels.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 md:mt-8 text-center"
          >
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredParcels.length} of {parcels.length} parcels
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedParcel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDetailsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl md:rounded-3xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Parcel Details
                </h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Parcel Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Parcel Information
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Name
                      </p>
                      <p className="font-medium">{selectedParcel.parcelName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Tracking ID
                      </p>
                      <p className="font-medium">
                        #{selectedParcel.trackingId}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Type
                      </p>
                      <p className="font-medium">
                        {selectedParcel.parcelType || 'Standard'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Weight
                      </p>
                      <p className="font-medium">
                        {selectedParcel.parcelWeight} kg
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Status
                  </h4>
                  <div
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                      selectedParcel.status
                    )}`}
                  >
                    {(() => {
                      const StatusIcon = getStatusIcon(selectedParcel.status);
                      return (
                        <>
                          <StatusIcon className="w-4 h-4 mr-2" />
                          {selectedParcel.status?.replace('-', ' ')}
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Cost */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Cost Details
                  </h4>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {selectedParcel.cost}৳
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Delivery fee included
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleTrackParcel(selectedParcel)}
                    className="flex-1 py-3 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Track Parcel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowDetailsModal(false)}
                    className="flex-1 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-600"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyParcels;
