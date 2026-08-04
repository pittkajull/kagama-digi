import { Outlet } from 'react-router-dom';
import { Footer } from '@/sections/footer/Footer';
import { Navbar } from '@/components/navigation/Navbar';

export function MarketingLayout() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
