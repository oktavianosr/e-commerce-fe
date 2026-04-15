import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../components/core/RootLayout';
import HomePage from '../features/home';

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      // Future routes: /products, /products/:slug, /login, /signup, etc.
    ],
  },
]);

export default router;
