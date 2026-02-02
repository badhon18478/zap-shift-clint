import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Upload,
  Package,
  Truck,
  Shield,
  MapPin,
} from 'lucide-react';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const { registerUser, updateUserProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const [showPassword, setShowPassword] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const password = watch('password', '');

  const checkPasswordStrength = pass => {
    let strength = 0;
    if (pass.length >= 8) strength += 2;
    if (/[A-Z]/.test(pass)) strength += 2;
    if (/[a-z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength += 2;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 3;
    return Math.min(strength, 10);
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStrengthColor = strength => {
    if (strength < 3) return 'bg-red-500';
    if (strength < 6) return 'bg-orange-500';
    if (strength < 9) return 'bg-lime-500';
    return 'bg-primary';
  };

  const getStrengthText = strength => {
    if (strength < 3) return 'Very Weak';
    if (strength < 6) return 'Weak';
    if (strength < 9) return 'Good';
    return 'Strong';
  };

  const handleRegistration = async data => {
    const toastId = toast.loading('Creating your account...');

    try {
      setUploadProgress(20);

      const profileImg = data.photo[0];
      if (!profileImg) {
        throw new Error('Profile image is required');
      }

      const result = await registerUser(data.email, data.password);
      setUploadProgress(40);

      const formData = new FormData();
      formData.append('image', profileImg);

      const imageApiUrl = `https://api.imgbb.com/1/upload?key=${
        import.meta.env.VITE_image_host_key
      }`;

      const imageRes = await axios.post(imageApiUrl, formData, {
        onUploadProgress: progressEvent => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(40 + progress * 0.3);
        },
      });

      const photoURL = imageRes?.data?.data?.url;
      setUploadProgress(70);

      if (!photoURL) {
        throw new Error('Image upload failed');
      }

      const userInfo = {
        name: data.name,
        email: data.email,
        photo: photoURL,
        role: 'user',
        status: 'active',
        createdAt: new Date().toISOString(),
        deliveryCredits: 100,
      };

      await axiosSecure.post('/users', userInfo);
      setUploadProgress(85);

      await updateUserProfile({
        displayName: data.name,
        photoURL,
      });

      setUploadProgress(100);

      toast.success(
        'Welcome to Parcel Express! Account created successfully!',
        {
          id: toastId,
          duration: 4000,
          icon: '🚚',
        }
      );

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Registration error:', error);
      let errorMessage = 'Registration failed. Please try again.';

      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email already registered. Please login instead.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage =
          'Password is too weak. Please choose a stronger password.';
      }

      toast.error(errorMessage, { id: toastId });
      setUploadProgress(0);
    }
  };

  const passwordStrength = checkPasswordStrength(password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-primary to-lime-500 rounded-2xl mb-4 shadow-lg shadow-primary/30">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Join{' '}
            <span className="bg-gradient-to-r from-primary to-lime-500 bg-clip-text text-transparent">
              Parcel Express
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Ship faster, track smarter, deliver better
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
          <form
            onSubmit={handleSubmit(handleRegistration)}
            className="space-y-6"
          >
            {/* Profile Picture */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4 group">
                <div className="w-28 h-28 rounded-full border-4 border-white dark:border-gray-800 shadow-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 group-hover:border-primary transition-all duration-300">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                      <User className="w-12 h-12" />
                    </div>
                  )}
                </div>
                <label
                  htmlFor="photo"
                  className="absolute bottom-2 right-2 bg-gradient-to-r from-primary to-lime-500 text-white p-3 rounded-full shadow-lg cursor-pointer hover:shadow-primary/50 hover:scale-110 transition-all duration-200"
                >
                  <Upload className="w-4 h-4" />
                </label>
                <input
                  id="photo"
                  type="file"
                  accept="image/*"
                  {...register('photo', {
                    required: 'Profile photo is required',
                    onChange: handleImageChange,
                  })}
                  className="hidden"
                />
              </div>
              {errors.photo && (
                <p className="text-sm text-red-500 dark:text-red-400 mt-1">
                  {errors.photo.message}
                </p>
              )}
            </div>

            {/* Name Field */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <User className="w-4 h-4 mr-2 text-primary" />
                Full Name
              </label>
              <input
                type="text"
                {...register('name', {
                  required: 'Name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="text-sm text-red-500 dark:text-red-400 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Mail className="w-4 h-4 mr-2 text-primary" />
                Email Address
              </label>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-sm text-red-500 dark:text-red-400 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Lock className="w-4 h-4 mr-2 text-primary" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                    pattern: {
                      value:
                        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                      message:
                        'Must include uppercase, lowercase, number & special character',
                    },
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none pr-12"
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Password Strength */}
              {password && (
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 dark:text-gray-400">
                      Password strength:
                    </span>
                    <span
                      className={`font-medium ${
                        passwordStrength < 3
                          ? 'text-red-500'
                          : passwordStrength < 6
                          ? 'text-orange-500'
                          : passwordStrength < 9
                          ? 'text-lime-500'
                          : 'text-primary'
                      }`}
                    >
                      {getStrengthText(passwordStrength)}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getStrengthColor(
                        passwordStrength
                      )} transition-all duration-300`}
                      style={{ width: `${(passwordStrength / 10) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {errors.password && (
                <p className="text-sm text-red-500 dark:text-red-400 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Progress Bar */}
            {isSubmitting && (
              <div className="space-y-2">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-lime-500 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                  Setting up your account... {Math.round(uploadProgress)}%
                </p>
              </div>
            )}

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                {...register('terms', {
                  required: 'You must accept the terms and conditions',
                })}
                className="mt-1 mr-3 h-4 w-4 text-primary focus:ring-primary/30 border-gray-300 dark:border-gray-600 rounded"
              />
              <label
                htmlFor="terms"
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                I agree to the{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>
            {errors.terms && (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.terms.message}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-lime-500 hover:from-primary/90 hover:to-lime-400/90 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 mr-3 text-white"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Creating Account...
                </span>
              ) : (
                'Start Shipping with 100 Credits'
              )}
            </button>

            {/* Login Link */}
            <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-300">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-primary font-semibold hover:text-primary/80 hover:underline transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
            <span className="mx-4 text-sm text-gray-500 dark:text-gray-400">
              Or continue with
            </span>
            <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
          </div>

          {/* Social Login */}
          <SocialLogin />
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: '100 Credits',
              desc: 'Start with free delivery credits',
              icon: <Package className="w-6 h-6 text-lime-500" />,
            },
            {
              title: 'Secure Shipping',
              desc: 'Insured and tracked parcels',
              icon: <Shield className="w-6 h-6 text-primary" />,
            },
            {
              title: 'Nationwide',
              desc: 'Coverage across Bangladesh',
              icon: <MapPin className="w-6 h-6 text-lime-500" />,
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="text-center p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-lime-500/10 mb-3">
                {feature.icon}
              </div>
              <div className="text-primary dark:text-lime-400 font-semibold mb-1">
                {feature.title}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {feature.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6">
          By signing up, you agree to our terms and privacy policy.
          <br />© {new Date().getFullYear()} Parcel Express. All rights
          reserved.
        </p>
      </div>
    </div>
  );
};

export default Register;
