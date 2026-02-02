import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
// import useAxiosSecure from '../hooks/useAxiosSecure';
// import useAuth from '../hooks/useAuth';
import {
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaIdCard,
  FaPhone,
  FaArrowRight,
  FaShippingFast,
} from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const Rider = () => {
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
  const selectedRegion = useWatch({ control, name: 'region' });

  const districtsByRegion = region => {
    if (!region || region === 'Select your Region') return [];
    const regionDistricts = serviceCenters.filter(c => c.region === region);
    const districts = regionDistricts.map(d => d.district);
    return [...new Set(districts)];
  };

  const handleRiderApplication = data => {
    if (
      !data.region ||
      data.region === 'Select your Region' ||
      !data.district ||
      data.district === 'Select your District'
    ) {
      Swal.fire({
        title: 'Validation Error!',
        text: 'Please select your region and district',
        icon: 'error',
      });
      return;
    }

    const riderData = {
      ...data,

      applicationDate: new Date().toISOString(),
      userId: user?.uid,
      userEmail: user?.email,
    };

    Swal.fire({
      title: 'Submit Application?',
      html: `
        <div class="text-left">
          <p class="text-lg mb-2">Please review your application details:</p>
          <p class="mb-1"><strong>Name:</strong> ${data.name}</p>
          <p class="mb-1"><strong>Email:</strong> ${data.email}</p>
          <p class="mb-1"><strong>Region/District:</strong> ${data.region} / ${data.district}</p>
          <p class="mb-1"><strong>Phone:</strong> ${data.phoneNumber}</p>
          <p class="mb-1"><strong>Bike:</strong> ${data.bikeBrandModelYear}</p>
        </div>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#84cc16',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Apply Now!',
      cancelButtonText: 'Review Details',
      customClass: {
        confirmButton: 'btn-confirm',
        cancelButton: 'btn-cancel',
      },
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure
          .post('/riders', riderData)
          .then(res => {
            Swal.fire({
              title: 'Success!',
              text: 'Application submitted successfully! We will review your application within 3-5 business days.',
              icon: 'success',
              confirmButtonColor: '#84cc16',
            });
            reset();
          })
          .catch(error => {
            Swal.fire({
              title: 'Error!',
              text:
                error.response?.data?.message || 'Failed to submit application',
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
            <FaMotorcycle className="text-3xl text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Be a Rider
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(handleRiderApplication)}
          className="space-y-8"
        >
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-lime-100">
            {/* Section Title */}
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-lime-100 rounded-lg">
                <FaUser className="text-xl text-lime-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                Tell us about yourself
              </h2>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-lime-500" />
                      Your Name
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: true })}
                    defaultValue={user?.displayName}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600">
                      Name is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaIdCard className="text-lime-500" />
                      Driving License Number
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('drivingLicenseNumber', { required: true })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.drivingLicenseNumber
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="Enter your driving license number"
                  />
                  {errors.drivingLicenseNumber && (
                    <p className="mt-2 text-sm text-red-600">
                      Driving license number is required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaEnvelope className="text-lime-500" />
                      Your Email
                    </div>
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: true })}
                    defaultValue={user?.email}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">
                      Email is required
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Region
                    </label>
                    <select
                      {...register('region', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.region ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select your Region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    {errors.region && (
                      <p className="mt-2 text-sm text-red-600">
                        Region is required
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your District
                    </label>
                    <select
                      {...register('district', { required: true })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                        errors.district ? 'border-red-500' : 'border-gray-300'
                      }`}
                      disabled={!selectedRegion || selectedRegion === ''}
                    >
                      <option value="">Select your District</option>
                      {districtsByRegion(selectedRegion).map((d, i) => (
                        <option key={i} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    {errors.district && (
                      <p className="mt-2 text-sm text-red-600">
                        District is required
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaIdCard className="text-lime-500" />
                      NID No
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('nid', { required: true })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.nid ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your National ID number"
                  />
                  {errors.nid && (
                    <p className="mt-2 text-sm text-red-600">NID is required</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaPhone className="text-lime-500" />
                      Phone Number
                    </div>
                  </label>
                  <input
                    type="tel"
                    {...register('phoneNumber', {
                      required: true,
                      pattern: {
                        value: /^[0-9]{10,11}$/,
                        message: 'Please enter a valid phone number',
                      },
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your phone number"
                  />
                  {errors.phoneNumber && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.phoneNumber.message || 'Phone number is required'}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaMotorcycle className="text-lime-500" />
                      Bike Brand, Model and Year
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('bikeBrandModelYear', { required: true })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.bikeBrandModelYear
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="e.g., Honda CD 70 - 2020"
                  />
                  {errors.bikeBrandModelYear && (
                    <p className="mt-2 text-sm text-red-600">
                      Bike details are required
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-lime-500" />
                      Bike Registration Number
                    </div>
                  </label>
                  <input
                    type="text"
                    {...register('bikeRegistrationNumber', { required: true })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                      errors.bikeRegistrationNumber
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="Enter bike registration number"
                  />
                  {errors.bikeRegistrationNumber && (
                    <p className="mt-2 text-sm text-red-600">
                      Registration number is required
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* About Yourself Textarea */}
            <div className="mt-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tell Us About Yourself
              </label>
              <textarea
                {...register('aboutYourself', {
                  required: true,
                  minLength: {
                    value: 50,
                    message:
                      'Please write at least 50 characters about yourself',
                  },
                })}
                rows={4}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition-colors ${
                  errors.aboutYourself ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Tell us about your experience, why you want to be a rider, and any relevant information..."
              />
              {errors.aboutYourself && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.aboutYourself.message || 'This field is required'}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="text-center pt-8">
              <button
                type="submit"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-lime-500 to-lime-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 hover:from-lime-600 hover:to-lime-700"
              >
                <span className="mr-3">Submit Application</span>
                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-200" />
                <div className="absolute inset-0 rounded-xl border-2 border-lime-500/20 group-hover:border-lime-500/40 transition-colors duration-200"></div>
              </button>
              <p className="mt-4 text-sm text-gray-600">
                By submitting your application, you agree to our terms and
                conditions
              </p>
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        input:focus,
        select:focus,
        textarea:focus {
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
        select,
        textarea {
          scrollbar-width: thin;
          scrollbar-color: #84cc16 #f0fdf4;
        }

        select::-webkit-scrollbar,
        textarea::-webkit-scrollbar {
          width: 8px;
        }

        select::-webkit-scrollbar-track,
        textarea::-webkit-scrollbar-track {
          background: #f0fdf4;
          border-radius: 4px;
        }

        select::-webkit-scrollbar-thumb,
        textarea::-webkit-scrollbar-thumb {
          background-color: #84cc16;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Rider;
