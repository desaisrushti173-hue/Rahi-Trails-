import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ToastContainer from '../components/ToastContainer';
import { ScrollTrail } from '../components/MotionPrimitives';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EBDD] text-[#1F2933]">
      <ScrollTrail />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ToastContainer />
    </div>
  );
}
