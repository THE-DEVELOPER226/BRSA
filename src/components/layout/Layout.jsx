import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import GrowthLine from './GrowthLine';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ScrollToTop />
      <GrowthLine />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}