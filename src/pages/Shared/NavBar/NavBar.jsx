import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../../assets/logo.png';
import {
  Briefcase,
  LogOut,
  CheckSquare,
  Menu,
  X,
  ChevronDown,
  Package,
  CreditCard,
  History,
  Home,
  MapPin,
  MessageCircle,
  HelpCircle,
  Truck,
} from 'lucide-react';
import useAuth from '../../../hooks/useAuth';

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success('Logged out successfully');
        setProfileDropdownOpen(false);
        setIsMobileMenuOpen(false);
      })
      .catch(error => {
        toast.error(error.message);
      });
  };

  // Navigation links for all users
  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/coverage', label: 'Coverage', icon: MapPin },
    { path: '/send-parcel', label: 'Send Parcel', icon: Package },
    { path: '/faq', label: 'FAQ', icon: HelpCircle },
    { path: '/contact', label: 'Contact', icon: MessageCircle },
    { path: '/be-a-rider', label: 'Be a Rider', icon: Truck },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl shadow-sm dark:bg-gray-900/95 border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <img src={logo} alt="Logo" className="w-8 h-8" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-lime-500 bg-clip-text text-transparent hidden sm:block"
            >
              Parcel Express
            </motion.h1>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center space-x-1">
            {navLinks.map(link => {
              const Icon = link.icon;
              return (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 group flex items-center gap-2 ${
                        isActive
                          ? 'text-white bg-gradient-to-r from-primary to-lime-500 shadow-md'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary dark:hover:bg-gray-800'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center space-x-3">
            {user ? (
              <>
                {/* Dashboard Link for Desktop */}
                <Link
                  to="/dashboard"
                  className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-lime-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Briefcase className="w-4 h-4" />
                  Dashboard
                </Link>

                {/* Profile Dropdown */}
                <div className="hidden lg:block relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 border-2 border-transparent hover:border-primary/20"
                  >
                    <img
                      src={
                        user.photoURL ||
                        'https://ui-avatars.com/api/?name=' +
                          (user.displayName || 'User') +
                          '&background=4F46E5&color=fff'
                      }
                      alt={user.displayName || 'User'}
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary shadow-md"
                    />
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${
                        profileDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileDropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setProfileDropdownOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 py-2 z-50 overflow-hidden"
                        >
                          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-primary/5 to-lime-500/5">
                            <p className="font-semibold text-gray-800 dark:text-white">
                              {user.displayName}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                              {user.email}
                            </p>
                          </div>

                          <Link
                            to="/dashboard/my-parcels"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors duration-200"
                          >
                            <Package className="w-5 h-5 text-primary" />
                            <span className="font-medium">My Parcels</span>
                          </Link>

                          <Link
                            to="/dashboard/payments"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors duration-200"
                          >
                            <CreditCard className="w-5 h-5 text-primary" />
                            <span className="font-medium">Payments</span>
                          </Link>

                          <Link
                            to="/dashboard/order-history"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors duration-200"
                          >
                            <History className="w-5 h-5 text-primary" />
                            <span className="font-medium">Order History</span>
                          </Link>

                          <div className="border-t border-gray-100 dark:border-gray-700 mt-2 pt-2">
                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 w-full transition-colors duration-200"
                            >
                              <LogOut className="w-5 h-5" />
                              <span className="font-medium">Logout</span>
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="hidden lg:flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/login"
                    className="px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:border-primary dark:hover:border-primary hover:text-primary dark:hover:text-primary transition-all duration-200"
                  >
                    Login
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/register"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-lime-500 rounded-xl hover:from-primary/90 hover:to-lime-400/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Register
                  </Link>
                </motion.div>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gradient-to-br hover:from-primary/10 hover:to-lime-500/10 transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="py-4 space-y-2">
                {/* User Info Mobile */}
                {user && (
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex items-center space-x-3 px-4 py-3 mb-3 rounded-xl bg-gradient-to-r from-primary/5 to-lime-500/5"
                  >
                    <img
                      src={
                        user.photoURL ||
                        'https://ui-avatars.com/api/?name=' +
                          (user.displayName || 'User') +
                          '&background=4F46E5&color=fff'
                      }
                      alt={user.displayName || 'User'}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                        {user.email}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Nav Links Mobile */}
                {navLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <NavLink
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                            isActive
                              ? 'text-white bg-gradient-to-r from-primary to-lime-500 shadow-md'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`
                        }
                      >
                        <Icon className="w-5 h-5" />
                        {link.label}
                      </NavLink>
                    </motion.div>
                  );
                })}

                {/* Dashboard Links for Mobile */}
                {user && (
                  <>
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-lime-500 rounded-xl shadow-md"
                      >
                        <Briefcase className="w-5 h-5" />
                        Dashboard
                      </Link>
                    </motion.div>

                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      <NavLink
                        to="/dashboard/my-parcels"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                            isActive
                              ? 'text-white bg-gradient-to-r from-primary to-lime-500 shadow-md'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`
                        }
                      >
                        <Package className="w-5 h-5" />
                        My Parcels
                      </NavLink>
                    </motion.div>

                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      <NavLink
                        to="/dashboard/payments"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                            isActive
                              ? 'text-white bg-gradient-to-r from-primary to-lime-500 shadow-md'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`
                        }
                      >
                        <CreditCard className="w-5 h-5" />
                        Payments
                      </NavLink>
                    </motion.div>
                  </>
                )}

                {/* Auth Buttons for Mobile */}
                {user ? (
                  <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 mt-4 text-sm font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </motion.button>
                ) : (
                  <div className="space-y-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      <Link
                        to="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block w-full px-4 py-3 text-sm font-semibold text-center text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:border-primary dark:hover:border-primary transition-all"
                      >
                        Login
                      </Link>
                    </motion.div>
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      <Link
                        to="/register"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block w-full px-4 py-3 text-sm font-semibold text-center text-white bg-gradient-to-r from-primary to-lime-500 rounded-xl hover:from-primary/90 hover:to-lime-400/90 transition-all shadow-md"
                      >
                        Register
                      </Link>
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
