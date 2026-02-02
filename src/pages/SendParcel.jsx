import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../hooks/useAxiosSecure';
import useAuth from '../hooks/useAuth';
import {
  FaBox,
  FaWeightHanging,
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShippingFast,
  FaArrowRight,
} from 'react-icons/fa';

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map(c => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const senderRegion = useWatch({ control, name: 'senderRegion' });
  const receiverRegion = useWatch({ control, name: 'receiverRegion' });

  const districtsByRegion = region => {
    if (!region || region === 'Pick a region') return [];
    const regionDistricts = serviceCenters.filter(c => c.region === region);
    const districts = regionDistricts.map(d => d.district);
    return [...new Set(districts)];
  };

  const handleSendParcel = data => {
    if (
      !data.senderRegion ||
      data.senderRegion === 'Pick a region' ||
      !data.receiverRegion ||
      data.receiverRegion === 'Pick a region' ||
      !data.senderDistrict ||
      data.senderDistrict === 'Pick a district' ||
      !data.receiverDistrict ||
      data.receiverDistrict === 'Pick a district'
    ) {
      Swal.fire({
        title: 'Validation Error!',
        text: 'Please select all regions and districts',
        icon: 'error',
      });
      return;
    }

    const isDocument = data.parcelType === 'document';
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }

    const parcelData = {
      ...data,
      cost: cost,
      status: 'pending',
      bookingDate: new Date().toISOString(),
      userId: user?.uid,
      userEmail: user?.email,
    };

    Swal.fire({
      title: 'Agree with the Cost?',
      html: `
        <div class="text-left">
          <p class="text-lg mb-2">You will be charged <strong class="text-2xl text-lime-600">${cost} taka</strong></p>
          <p class="mb-1"><strong>Parcel Type:</strong> ${
            isDocument ? 'Document' : 'Non-Document'
          }</p>
          <p class="mb-1"><strong>Weight:</strong> ${data.parcelWeight} kg</p>
          <p><strong>Route:</strong> ${
            data.senderDistrict
          } <span class="mx-2">→</span> ${data.receiverDistrict}</p>
        </div>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#84cc16',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Send Parcel!',
      cancelButtonText: 'Review Details',
      customClass: {
        confirmButton: 'btn-confirm',
        cancelButton: 'btn-cancel',
      },
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure
          .post('/parcels', parcelData)
          .then(res => {
            Swal.fire({
              title: 'Success!',
              text: 'Parcel sent successfully!',
              icon: 'success',
              confirmButtonColor: '#84cc16',
            });
            reset();
          })
          .catch(error => {
            Swal.fire({
              title: 'Error!',
              text: error.response?.data?.message || 'Failed to send parcel',
              icon: 'error',
            });
          });
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-lime-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-lime-500 to-lime-600 rounded-2xl shadow-lg mb-6 transform hover:scale-105 transition-transform duration-200">
            <FaShippingFast className="text-3xl text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Send A Parcel
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Fast, reliable, and secure parcel delivery services
          </p>
        </div>

        <form onSubmit={handleSubmit(handleSendParcel)} className="space-y-8">
          {/* Parcel Information Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-lime-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-lime-100 rounded-lg">
                <FaBox className="text-xl text-lime-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                Parcel Information
              </h2>
            </div>

            {/* Parcel Type Cards */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Select Parcel Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label
                  className={`relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    !errors.parcelType
                      ? 'border-gray-200 hover:border-lime-400'
                      : 'border-red-300'
                  }`}
                >
                  <input
                    type="radio"
                    {...register('parcelType', { required: true })}
                    value="document"
                    className="hidden peer"
                    defaultChecked
                  />
                  <div className="mr-4 flex items-center justify-center w-10 h-10 border-2 border-gray-300 rounded-lg peer-checked:border-lime-500 peer-checked:bg-lime-50">
                    <div className="w-4 h-4 rounded-full bg-gray-300 peer-checked:bg-lime-500"></div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Document</div>
                    <div className="text-sm text-gray-500">
                      Letters, papers, documents
                    </div>
                  </div>
                </label>

                <label
                  className={`relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    !errors.parcelType
                      ? 'border-gray-200 hover:border-lime-400'
                      : 'border-red-300'
                  }`}
                >
                  <input
                    type="radio"
                    {...register('parcelType', { required: true })}
                    value="non-document"
                    className="hidden peer"
                  />
                  <div className="mr-4 flex items-center justify-center w-10 h-10 border-2 border-gray-300 rounded-lg peer-checked:border-lime-500 peer-checked:bg-lime-50">
                    <div className="w-4 h-4 rounded-full bg-gray-300 peer-checked:bg-lime-500"></div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Non-Document
                    </div>
                    <div className="text-sm text-gray-500">
                      Packages, goods, items
                    </div>
                  </div>
                </label>
              </div>
              {errors.parcelType && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Please select parcel type
                </p>
              )}
            </div>

            {/* Parcel Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <FaBox className="text-lime-500" />
                    Parcel Name
                  </div>
                </label>
                <input
                  type="text"
                  {...register('parcelName', { required: true })}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                    errors.parcelName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Important Documents"
                />
                {errors.parcelName && (
                  <p className="mt-2 text-sm text-red-600">
                    Parcel name is required
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <FaWeightHanging className="text-lime-500" />
                    Parcel Weight (kg)
                  </div>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    {...register('parcelWeight', {
                      required: true,
                      min: 0.1,
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.parcelWeight ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="0.00"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <span className="text-gray-500">kg</span>
                  </div>
                </div>
                {errors.parcelWeight && (
                  <p className="mt-2 text-sm text-red-600">
                    Valid weight is required (min 0.1kg)
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Sender & Receiver Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sender Details */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-lime-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-lime-100 rounded-lg">
                  <FaUser className="text-xl text-lime-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Sender Details
                </h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-lime-500" />
                      Sender Name
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('senderName', { required: true })}
                    defaultValue={user?.displayName}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaEnvelope className="text-lime-500" />
                      Sender Email
                    </div>
                  </label>
                  <input
                    type="email"
                    {...register('senderEmail', { required: true })}
                    defaultValue={user?.email}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Region
                    </label>
                    <select
                      {...register('senderRegion', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.senderRegion
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      District
                    </label>
                    <select
                      {...register('senderDistrict', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.senderDistrict
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                      disabled={!senderRegion || senderRegion === ''}
                    >
                      <option value="">Select District</option>
                      {districtsByRegion(senderRegion).map((d, i) => (
                        <option key={i} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-lime-500" />
                      Sender Address
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('senderAddress', { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                    placeholder="House No, Street, Area"
                  />
                </div>
              </div>
            </div>

            {/* Receiver Details */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-lime-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-lime-100 rounded-lg">
                  <FaUser className="text-xl text-lime-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Receiver Details
                </h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-lime-500" />
                      Receiver Name
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('receiverName', { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaEnvelope className="text-lime-500" />
                      Receiver Email
                    </div>
                  </label>
                  <input
                    type="email"
                    {...register('receiverEmail', { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Region
                    </label>
                    <select
                      {...register('receiverRegion', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.receiverRegion
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      District
                    </label>
                    <select
                      {...register('receiverDistrict', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.receiverDistrict
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                      disabled={!receiverRegion || receiverRegion === ''}
                    >
                      <option value="">Select District</option>
                      {districtsByRegion(receiverRegion).map((d, i) => (
                        <option key={i} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-lime-500" />
                      Receiver Address
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('receiverAddress', { required: true })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors"
                    placeholder="House No, Street, Area"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center pt-8">
            <button
              type="submit"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-lime-500 to-lime-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 hover:from-lime-600 hover:to-lime-700"
            >
              <span className="mr-3">Send Parcel</span>
              <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-200" />
              <div className="absolute inset-0 rounded-xl border-2 border-lime-500/20 group-hover:border-lime-500/40 transition-colors duration-200"></div>
            </button>
            <p className="mt-4 text-sm text-gray-600">
              By clicking "Send Parcel", you agree to our terms and conditions
            </p>
          </div>
        </form>
      </div>

      <style jsx>{`
        input:focus,
        select:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(132, 204, 22, 0.1);
        }

        .btn-confirm {
          background-color: #84cc16 !important;
          transition: all 0.2s ease;
        }

        .btn-confirm:hover {
          background-color: #65a30d !important;
          transform: translateY(-1px);
        }

        .btn-cancel {
          background-color: #6b7280 !important;
          transition: all 0.2s ease;
        }

        .btn-cancel:hover {
          background-color: #4b5563 !important;
          transform: translateY(-1px);
        }

        /* Custom scrollbar */
        select {
          scrollbar-width: thin;
          scrollbar-color: #84cc16 #f0fdf4;
        }

        select::-webkit-scrollbar {
          width: 8px;
        }

        select::-webkit-scrollbar-track {
          background: #f0fdf4;
          border-radius: 4px;
        }

        select::-webkit-scrollbar-thumb {
          background-color: #84cc16;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default SendParcel;
