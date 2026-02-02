import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import Home from '../pages/Home/Home/Home';
import Coverage from '../pages/Coverage/Coverage';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/Auth/Login/Login';
import Register from '../pages/Auth/Register/Register';
import PrivateRoute from './PrivateRoute';
import Rider from '../pages/Rider/Rider';
import DashboardLayout from '../layouts/DashboardLayout';
import MyParcels from '../pages/MyParcels';
import SendParcel from '../pages/SendParcel';
import Payment from '../pages/Dashboard/Payment';
import PaymentHistory from '../pages/Dashboard/PaymentsHistory';
// import OrderHistory from '../pages/OrderHistory';
import FAQ from '../pages/FAQ';
import Contact from '../pages/Contact';
import PaymentSuccess from '../pages/PaymentSuccess';
import PaymentFailed from '../pages/PaymentFailed';
import ManageRiders from '../pages/Dashboard/ManageRiders';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'be-a-rider',
        element: (
          <PrivateRoute>
            <Rider />
          </PrivateRoute>
        ),
        loader: () => fetch('/serviceCenters.json').then(res => res.json()),
      },
      {
        path: 'send-parcel',
        element: (
          <PrivateRoute>
            <SendParcel />
          </PrivateRoute>
        ),
        loader: () => fetch('/serviceCenters.json').then(res => res.json()),
      },
      {
        path: 'coverage',
        Component: Coverage,
        loader: () => fetch('/serviceCenters.json').then(res => res.json()),
      },
      {
        path: 'faq',
        Component: FAQ,
      },
      // {
      //   path: '/be-a-rider',
      //   Component: R,
      // },
      {
        path: 'contact',
        Component: Contact,
      },
    ],
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: 'payment-success', // ✅
        Component: PaymentSuccess,
      },
      {
        path: 'payment-failed', // ✅
        Component: PaymentFailed,
      },
      {
        path: 'my-parcels',
        element: <MyParcels />,
      },
      {
        path: 'payment/:id',
        element: <Payment />,
      },
      {
        path: 'payment-history',
        element: <PaymentHistory />,
      },
      {
        path: 'manage-riders',
        element: <ManageRiders></ManageRiders>,
      },
    ],
  },
]);
