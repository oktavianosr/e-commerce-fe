import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';
import RequireAdmin from './components/RequireAdmin';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },

      // Authenticated routes
      {
        element: <RequireAuth />,
        children: [
          { path: '/cart', element: <div>Cart (coming soon)</div> },
          { path: '/checkout', element: <div>Checkout (coming soon)</div> },
          { path: '/orders', element: <div>Orders (coming soon)</div> },
          { path: '/orders/:id', element: <div>Order detail (coming soon)</div> },
          { path: '/account', element: <div>Account (coming soon)</div> },
        ],
      },

      // Admin routes
      {
        element: <RequireAuth />,
        children: [
          {
            element: <RequireAdmin />,
            children: [
              { path: '/admin', element: <div>Admin dashboard (coming soon)</div> },
              { path: '/admin/products', element: <div>Admin products (coming soon)</div> },
              { path: '/admin/orders', element: <div>Admin orders (coming soon)</div> },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
