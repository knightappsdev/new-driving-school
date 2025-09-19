import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import CTABar from './components/CTABar';
import Courses from './components/Courses';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ExitIntentModal from './components/ExitIntentModal';
import WhatsAppBot from './components/WhatsAppBot';

function App() {
  return (
    <div className="min-h-screen bg-white font-primary">
      <Navbar />
      <Hero />
      <Features />
      <CTABar />
      <Courses />
      <Testimonials />
      <CTA />
      <Footer />
      <ExitIntentModal />
      <WhatsAppBot />
    </div>
  );
}

export default App;
