import React, { useState, useEffect } from 'react';
import {
  FaCheckCircle,
  FaTimesCircle,
  FaTrash,
  FaEye,
  FaMotorcycle,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from 'react-icons/fa';
import Swal from 'sweetalert2';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
import { format } from 'date-fns';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const ManageRiders = () => {
  const [riders, setRiders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRider, setSelectedRider] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const axiosSecure = useAxiosSecure();

  // Fetch all riders
  useEffect(() => {
    fetchRiders();
  }, []);

  const fetchRiders = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.get('/riders');
      setRiders(res.data);
    } catch (error) {
      console.error('Error fetching riders:', error);
      Swal.fire('Error!', 'Failed to load riders data', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle approve rider
  const handleApprove = async id => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to approve this rider?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, approve!',
      cancelButtonText: 'Cancel',
    }).then(async result => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.patch(`/riders/${id}`, {
            status: 'approved',
            approvedAt: new Date().toISOString(),
          });

          Swal.fire(
            'Approved!',
            'Rider has been approved successfully.',
            'success'
          );
          fetchRiders(); // Refresh list
        } catch (error) {
          Swal.fire('Error!', 'Failed to approve rider', 'error');
        }
      }
    });
  };

  // Handle reject rider
  const handleReject = async id => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to reject this rider application?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, reject!',
      cancelButtonText: 'Cancel',
    }).then(async result => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.patch(`/riders/${id}`, {
            status: 'rejected',
            rejectedAt: new Date().toISOString(),
          });

          Swal.fire(
            'Rejected!',
            'Rider application has been rejected.',
            'success'
          );
          fetchRiders(); // Refresh list
        } catch (error) {
          Swal.fire('Error!', 'Failed to reject rider', 'error');
        }
      }
    });
  };

  // Handle delete rider
  const handleDelete = async id => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this rider data!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    }).then(async result => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/riders/${id}`);

          Swal.fire('Deleted!', 'Rider has been deleted.', 'success');
          fetchRiders(); // Refresh list
        } catch (error) {
          Swal.fire('Error!', 'Failed to delete rider', 'error');
        }
      }
    });
  };

  // View rider details
  const handleViewDetails = rider => {
    setSelectedRider(rider);
    setIsModalOpen(true);
  };

  // Get status badge color
  const getStatusBadge = status => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Filter riders by status
  const pendingRiders = riders.filter(rider => rider.status === 'pending');
  const approvedRiders = riders.filter(rider => rider.status === 'approved');
  const rejectedRiders = riders.filter(rider => rider.status === 'rejected');

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
              <FaMotorcycle className="text-2xl text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Manage Riders
            </h1>
          </div>
          <p className="text-gray-600">
            View and manage all rider applications. Approve, reject, or delete
            rider accounts.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Pending Applications
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {pendingRiders.length}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <FaCalendarAlt className="text-2xl text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Approved Riders
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {approvedRiders.length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FaCheckCircle className="text-2xl text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Rejected Applications
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {rejectedRiders.length}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <FaTimesCircle className="text-2xl text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Riders Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                All Rider Applications
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  Total: {riders.length}
                </span>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-500">Loading riders...</p>
            </div>
          ) : riders.length === 0 ? (
            <div className="py-12 text-center">
              <FaMotorcycle className="inline-block text-4xl text-gray-300 mb-4" />
              <p className="text-gray-500">No rider applications found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rider
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bike Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {riders.map(rider => (
                    <tr
                      key={rider._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <FaUser className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {rider.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {rider.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="flex items-center gap-2">
                            <FaPhone className="text-gray-400" />
                            {rider.phoneNumber}
                          </div>
                          <div className="text-sm text-gray-500">
                            License: {rider.drivingLicenseNumber}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-gray-400" />
                            {rider.district}
                          </div>
                          <div className="text-sm text-gray-500">
                            {rider.region}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {rider.bikeBrandModelYear}
                        </div>
                        <div className="text-sm text-gray-500">
                          Reg: {rider.bikeRegistrationNumber}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                            rider.status
                          )}`}
                        >
                          {rider.status.charAt(0).toUpperCase() +
                            rider.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {rider.createAt
                          ? format(new Date(rider.createAt), 'MMM dd, yyyy')
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewDetails(rider)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                            title="View Details"
                          >
                            <FaEye className="h-5 w-5" />
                          </button>

                          {rider.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(rider._id)}
                                className="text-green-600 hover:text-green-900 p-2 rounded-lg hover:bg-green-50 transition-colors"
                                title="Approve"
                              >
                                <FaCheckCircle className="h-5 w-5" />
                              </button>
                              <button
                                onClick={() => handleReject(rider._id)}
                                className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-colors"
                                title="Reject"
                              >
                                <FaTimesCircle className="h-5 w-5" />
                              </button>
                            </>
                          )}

                          <button
                            onClick={() => handleDelete(rider._id)}
                            className="text-gray-600 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <FaTrash className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Rider Details Modal */}
      {isModalOpen && selectedRider && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Rider Details
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-6">
                {/* Personal Info */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FaUser className="text-blue-500" />
                    Personal Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="font-medium">{selectedRider.name}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{selectedRider.email}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Phone Number</p>
                      <p className="font-medium">{selectedRider.phoneNumber}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">NID Number</p>
                      <p className="font-medium">{selectedRider.nid}</p>
                    </div>
                  </div>
                </div>

                {/* Location Info */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-green-500" />
                    Location Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Region</p>
                      <p className="font-medium">{selectedRider.region}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">District</p>
                      <p className="font-medium">{selectedRider.district}</p>
                    </div>
                  </div>
                </div>

                {/* Bike Info */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FaMotorcycle className="text-purple-500" />
                    Bike Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Bike Model & Year</p>
                      <p className="font-medium">
                        {selectedRider.bikeBrandModelYear}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">
                        Registration Number
                      </p>
                      <p className="font-medium">
                        {selectedRider.bikeRegistrationNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    Documents
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Driving License</p>
                      <p className="font-medium">
                        {selectedRider.drivingLicenseNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* About Section */}
                {selectedRider.aboutYourself && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">
                      About The Rider
                    </h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 whitespace-pre-line">
                        {selectedRider.aboutYourself}
                      </p>
                    </div>
                  </div>
                )}

                {/* Application Info */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    Application Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">
                        Application Status
                      </p>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                          selectedRider.status
                        )}`}
                      >
                        {selectedRider.status.charAt(0).toUpperCase() +
                          selectedRider.status.slice(1)}
                      </span>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500">Application Date</p>
                      <p className="font-medium">
                        {selectedRider.createAt
                          ? format(new Date(selectedRider.createAt), 'PPpp')
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex justify-end space-x-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
                {selectedRider.status === 'pending' && (
                  <>
                    <button
                      onClick={() => {
                        handleApprove(selectedRider._id);
                        setIsModalOpen(false);
                      }}
                      className="px-6 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <FaCheckCircle /> Approve
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedRider._id);
                        setIsModalOpen(false);
                      }}
                      className="px-6 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <FaTimesCircle /> Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRiders;
