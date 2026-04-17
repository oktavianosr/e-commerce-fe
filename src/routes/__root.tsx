import { createRootRoute, Outlet } from '@tanstack/react-router';
import Navbar from '@components/layouts/Navbar';
import Footer from '@components/layouts/Footer';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-belibang-black text-white font-poppins">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
