import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration } from 'react-router-dom';
import { MarketingLayout } from '@/layouts/MarketingLayout';
import { LoadingState } from '@/components/feedback/LoadingState';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ProgramsPage = lazy(() => import('@/pages/ProgramsPage'));
const CommunityPage = lazy(() => import('@/pages/CommunityPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RouteShell() {
  return (
    <>
      <ScrollRestoration />
      <Suspense fallback={<LoadingState label="Memuat halaman" />}>
        <Outlet />
      </Suspense>
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <RouteShell />,
    children: [
      {
        element: <MarketingLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/tentang', element: <AboutPage /> },
          { path: '/program', element: <ProgramsPage /> },
          { path: '/komunitas', element: <CommunityPage /> },
          { path: '/kontak', element: <ContactPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
