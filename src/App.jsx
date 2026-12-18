import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import { EmptyState } from './components/StateViews';

const HomePage = lazy(() => import('./pages/HomePage'));
const ExploreGuidesPage = lazy(() => import('./pages/ExploreGuidesPage'));
const GuideProfilePage = lazy(() => import('./pages/GuideProfilePage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const TouristDashboardPage = lazy(() => import('./pages/TouristDashboardPage'));
const GuideRegisterPage = lazy(() => import('./pages/GuideRegisterPage'));
const GuideDashboardPage = lazy(() => import('./pages/GuideDashboardPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AboutPage = lazy(() =>
  import('./pages/InfoPages').then((module) => ({ default: module.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/InfoPages').then((module) => ({ default: module.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/InfoPages').then((module) => ({ default: module.LegalPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
      >
        <Suspense
          fallback={
            <div className="px-4 py-16 text-center text-sm font-medium text-[#064B50]">
              Loading your Ratnagiri trail…
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExploreGuidesPage />} />
            <Route path="/guides/:id" element={<GuideProfilePage />} />
            <Route path="/book/:guideId" element={<BookingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/become-guide" element={<GuideRegisterPage />} />
            <Route path="/dashboard/tourist" element={<TouristDashboardPage />} />
            <Route path="/dashboard/guide" element={<GuideDashboardPage />} />
            <Route path="/dashboard/admin" element={<AdminDashboardPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route
              path="*"
              element={
                <div className="max-w-3xl mx-auto px-4 py-16">
                  <EmptyState
                    title="Page not found"
                    description="The Ratnagiri trail you’re looking for doesn’t exist. Head back home or explore our verified local guides."
                    actionLabel="Go Back Home"
                    actionTo="/"
                  />
                </div>
              }
            />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </BrowserRouter>
    </AppProvider>
  );
}
