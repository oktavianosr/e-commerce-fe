import { Outlet } from 'react-router-dom';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';

export default function RootLayout() {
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
