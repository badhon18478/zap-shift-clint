import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  FileText,
  BarChart3,
  Truck,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Home,
  CreditCard,
  Search,
  Calendar,
  Clock,
  LogOut,
  TrendingUp,
  Shield,
  HelpCircle,
  Bell,
  MessageSquare,
  Activity,
  DollarSign,
  Globe,
  MapPin,
  UserCheck,
  ShoppingCart,
  Star,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Download,
  Filter,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
} from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../hooks/useAxiosSecure';

const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const axiosSecure = useAxiosSecure();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Fetch dashboard stats
  const { data: stats = {} } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get('/dashboard/stats');
        return res.data;
      } catch (error) {
        console.error('Error fetching stats:', error);
        return {
          totalParcels: 1247,
          activeJobs: 42,
          totalRevenue: 12500,
          totalUsers: 312,
          pendingParcels: 15,
          deliveredToday: 28,
          earnings: 4500,
          satisfactionRate: 94.5,
        };
      }
    },
  });

  const dashboardLinks = [
    {
      path: '/dashboard',
      label: 'Overview',
      icon: LayoutDashboard,
      badge: 'New',
    },
    {
      path: '/dashboard/my-parcels',
      label: 'My Parcels',
      icon: Package,
      badge: stats.pendingParcels || 0,
    },
    {
      path: '/dashboard/manage-riders',
      label: 'Manage Riders',
      icon: FileText,
    },
    { path: '/dashboard/accepted-tasks', label: 'Accepted Tasks', icon: Truck },
    { path: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
    {
      path: '/dashboard/payment-success',
      label: 'Payment Success',
      icon: BarChart3,
    },
    {
      path: '/dashboard/payments',
      label: 'Payments',
      icon: CreditCard,
      color: 'text-emerald-500',
    },
    { path: '/dashboard/users', label: 'Users', icon: Users },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  const quickActions = [
    {
      label: 'New Parcel',
      icon: Package,
      color: 'from-lime-500 to-emerald-500',
      path: '/send-parcel',
    },
    {
      label: 'Track Shipment',
      icon: Truck,
      color: 'from-blue-500 to-cyan-500',
      path: '/track',
    },
    {
      label: 'Make Payment',
      icon: DollarSign,
      color: 'from-purple-500 to-pink-500',
      path: '/dashboard/payments',
    },
    {
      label: 'Support',
      icon: MessageSquare,
      color: 'from-orange-500 to-red-500',
      path: '/contact',
    },
  ];

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const isActive = path => location.pathname === path;

  const handleSearch = e => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Implement search functionality
      toast.success(`Searching for: ${searchTerm}`);
    }
  };

  const recentActivities = [
    {
      id: 1,
      type: 'parcel',
      action: 'Parcel #TRK-789 delivered',
      time: '2 mins ago',
      icon: CheckCircle,
      color: 'text-emerald-500',
    },
    {
      id: 2,
      type: 'payment',
      action: 'Payment received $450',
      time: '15 mins ago',
      icon: DollarSign,
      color: 'text-lime-500',
    },
    {
      id: 3,
      type: 'user',
      action: 'New user registered',
      time: '1 hour ago',
      icon: UserCheck,
      color: 'text-blue-500',
    },
    {
      id: 4,
      type: 'alert',
      action: 'Delay in shipment #TRK-456',
      time: '2 hours ago',
      icon: AlertCircle,
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-lime-50/10 to-emerald-50/10 dark:from-gray-900/90 dark:via-gray-800/80 dark:to-gray-700/70">
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: isSidebarCollapsed ? 80 : 280 }}
          className="flex flex-col bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl border-r border-gray-200/50 dark:border-gray-800/50 transition-all duration-500 z-40"
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50 flex-shrink-0">
            <div className="flex items-center justify-between">
              <Link
                to="/dashboard"
                className="flex items-center space-x-3 group min-w-0"
              >
                {isSidebarCollapsed ? (
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    className="p-2.5 bg-gradient-to-r from-lime-500 to-emerald-500 rounded-xl shadow-lg flex-shrink-0"
                  >
                    <LayoutDashboard className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="p-2.5 bg-gradient-to-r from-lime-500 to-emerald-500 rounded-xl shadow-lg flex-shrink-0"
                    >
                      <LayoutDashboard className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="min-w-0">
                      <h1 className="text-2xl font-bold bg-gradient-to-r from-lime-500 to-emerald-500 bg-clip-text text-transparent truncate">
                        Dashboard
                      </h1>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        Welcome back,{' '}
                        {user?.displayName?.split(' ')[0] || 'User'}!
                      </p>
                    </div>
                  </>
                )}
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gradient-to-r hover:from-lime-100 hover:to-emerald-100 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all"
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {dashboardLinks.map((link, index) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`group relative flex items-center p-3 rounded-xl transition-all duration-300 ${
                      active
                        ? 'bg-gradient-to-r from-lime-500 to-emerald-500 text-white shadow-lg'
                        : 'text-gray-700 dark:text-gray-200 hover:bg-lime-50/50 dark:hover:bg-gray-800/50 hover:text-lime-600 hover:shadow-sm'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon
                      className={`w-5 h-5 mr-3 flex-shrink-0 transition-transform group-hover:scale-110 ${
                        active ? 'text-white' : 'text-gray-500'
                      } ${link.color || ''}`}
                    />
                    {!isSidebarCollapsed && (
                      <span className="font-medium truncate text-sm flex-1">
                        {link.label}
                      </span>
                    )}
                    {link.badge && (
                      <span
                        className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300'
                        }`}
                      >
                        {link.badge}
                      </span>
                    )}
                    {active && !isSidebarCollapsed && (
                      <div className="absolute right-3 w-1.5 h-1.5 bg-white rounded-full"></div>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Quick Actions (Collapsed View) */}
          {isSidebarCollapsed && (
            <div className="p-4 space-y-2 border-t border-gray-200/50 dark:border-gray-800/50">
              {quickActions.slice(0, 3).map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-lime-100 to-emerald-100 dark:from-gray-800 dark:to-gray-700 hover:shadow-md transition-all"
                    onClick={() => navigate(action.path)}
                  >
                    <Icon className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                  </motion.button>
                );
              })}
            </div>
          )}

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 space-y-3">
            {!isSidebarCollapsed && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-gradient-to-r from-lime-50 to-emerald-50 dark:from-gray-800/50 dark:to-gray-700/50 rounded-xl hover:shadow-sm transition-all"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={
                          user?.photoURL ||
                          `https://ui-avatars.com/api/?name=${
                            user?.displayName || 'User'
                          }&background=84cc16&color=ffffff`
                        }
                        alt="User"
                        className="w-10 h-10 rounded-lg border-2 border-lime-500 shadow-sm object-cover"
                      />
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                        {user?.displayName}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(action.path)}
                        className={`p-2 rounded-xl bg-gradient-to-r ${action.color} text-white text-xs font-medium flex items-center justify-center gap-1 hover:shadow-lg transition-all`}
                      >
                        <Icon className="w-3 h-3" />
                        <span className="truncate">{action.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 p-3 text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-all group"
            >
              <LogOut className="w-4 h-4 group-hover:-rotate-180 transition-transform" />
              {!isSidebarCollapsed && (
                <span className="font-medium text-sm">Logout</span>
              )}
            </motion.button>
          </div>
        </motion.aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Topbar */}
          <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-sm border-b border-gray-200 dark:border-gray-800 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Mobile Menu Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gradient-to-br hover:from-lime-100 hover:to-emerald-100 dark:hover:from-gray-700 dark:hover:to-gray-600 shadow-sm transition-all"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  ) : (
                    <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  )}
                </motion.button>

                {/* Breadcrumb */}
                <div className="hidden md:flex items-center space-x-2 text-sm font-medium">
                  <Link
                    to="/dashboard"
                    className="flex items-center text-gray-500 hover:text-lime-600 transition-colors p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Home className="w-4 h-4 mr-1" />
                    Dashboard
                  </Link>
                  <span className="text-gray-400">/</span>
                  <span className="bg-gradient-to-r from-lime-500 to-emerald-500 bg-clip-text text-transparent font-bold capitalize">
                    {location.pathname.split('/').pop()?.replace(/-/g, ' ') ||
                      'Overview'}
                  </span>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="hidden lg:block">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search dashboard..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2.5 w-64 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all"
                    />
                  </div>
                </form>
              </div>

              {/* Header Actions */}
              <div className="flex items-center space-x-3">
                {/* Notifications */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-lime-50 dark:hover:bg-gray-700 transition-colors relative"
                  >
                    <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"></span>
                  </motion.button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Notifications
                        </h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {recentActivities.map(activity => {
                          const Icon = activity.icon;
                          return (
                            <div
                              key={activity.id}
                              className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-0"
                            >
                              <div className="flex items-start space-x-3">
                                <Icon
                                  className={`w-5 h-5 mt-0.5 ${activity.color}`}
                                />
                                <div className="flex-1">
                                  <p className="text-sm text-gray-900 dark:text-white">
                                    {activity.action}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {activity.time}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <Link
                        to="/dashboard/notifications"
                        className="block text-center py-2 text-sm text-lime-600 hover:text-lime-700"
                      >
                        View all notifications
                      </Link>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="hidden lg:flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Today's Revenue
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ${stats.earnings || '4.5K'}
                    </p>
                  </div>
                  <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Satisfaction
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {stats.satisfactionRate || 94.5}%
                    </p>
                  </div>
                </div>

                {/* User Profile */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                  >
                    <div className="relative">
                      <img
                        src={
                          user?.photoURL ||
                          `https://ui-avatars.com/api/?name=${
                            user?.displayName || 'User'
                          }&background=84cc16&color=ffffff`
                        }
                        alt="User"
                        className="w-9 h-9 rounded-lg border-2 border-lime-500 shadow-sm object-cover"
                      />
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="hidden lg:block min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="font-medium text-gray-900 dark:text-white text-sm truncate max-w-32">
                          {user?.displayName}
                        </p>
                        <Shield className="w-3 h-3 text-lime-500" />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {user?.role || 'Administrator'}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400 hidden lg:block" />
                  </motion.button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Enhanced Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-lime-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-lime-100 dark:border-gray-700 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Total Parcels
                      </p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        {stats.totalParcels?.toLocaleString() || '1,247'}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-lime-100 dark:bg-lime-900/30">
                      <Package className="w-6 h-6 text-lime-600 dark:text-lime-400" />
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      +12.5%
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">
                      from last month
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-emerald-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-emerald-100 dark:border-gray-700 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Active Jobs
                      </p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        {stats.activeJobs || 42}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                      <Truck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-blue-500 mr-1" />
                    <span className="text-blue-600 dark:text-blue-400 font-medium">
                      Avg. 2.5 days
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-blue-100 dark:border-gray-700 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Total Revenue
                      </p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        ${stats.totalRevenue?.toLocaleString() || '12.5K'}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30">
                      <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      +24.3%
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">
                      growth
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-purple-100 dark:border-gray-700 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Active Users
                      </p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        {stats.totalUsers?.toLocaleString() || 312}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
                      <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <UserCheck className="w-4 h-4 text-purple-500 mr-1" />
                    <span className="text-purple-600 dark:text-purple-400 font-medium">
                      15 new today
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Recent Activity & Quick Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="lg:col-span-2 bg-white dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Recent Activity
                    </h2>
                    <Link
                      to="/dashboard/activity"
                      className="text-sm text-lime-600 hover:text-lime-700 font-medium"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {recentActivities.map(activity => {
                      const Icon = activity.icon;
                      return (
                        <motion.div
                          key={activity.id}
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`p-2 rounded-lg ${activity.color.replace(
                                'text',
                                'bg'
                              )}/10`}
                            >
                              <Icon className={`w-5 h-5 ${activity.color}`} />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {activity.action}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {activity.time}
                              </p>
                            </div>
                          </div>
                          <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                            <Eye className="w-4 h-4 text-gray-400" />
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-br from-lime-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg"
                >
                  <h2 className="text-xl font-bold mb-6">Performance</h2>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-lime-100">Delivery Success</span>
                        <span className="font-bold">96.2%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full"
                          style={{ width: '96.2%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-lime-100">
                          Customer Satisfaction
                        </span>
                        <span className="font-bold">94.5%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full"
                          style={{ width: '94.5%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-lime-100">On-time Delivery</span>
                        <span className="font-bold">89.7%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full"
                          style={{ width: '89.7%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/20">
                    <p className="text-sm text-lime-100">
                      Monthly Target: $15K
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold">
                        ${stats.earnings || '4.5K'}
                      </span>
                      <span className="text-lime-100">30% achieved</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Main Content Outlet */}
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
