import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ScanPage from './components/ScanPage';
import CommandCenter from './components/CommandCenter';
import ResultsPage from './components/ResultsPage';
import backgroundImage from './assets/background.png';
import dashboardBg from './assets/dashboard-bg.jpg';
import './index.css';

// Landing Page Component
function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-black text-white overflow-hidden">
        {/* Background with code screen overlay */}
        <div className="fixed inset-0 z-0">
          {/* Base background */}
          <div className="absolute inset-0 bg-black" />
          
          {/* Background code image with fade effect */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
          
          {/* Gradient overlays for fade effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-40" />
          
          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 0, 0, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 0, 0, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
          
          {/* Vignette effect */}
          <div className="absolute inset-0 bg-radial-gradient opacity-50" 
               style={{
                 background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%)'
               }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/command-center" element={<CommandCenter />} />
            <Route path="/results" element={<ResultsPage />} />
          </Routes>
        </div>

        {/* Ambient red glow effects */}
        <div className="fixed top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
      </div>
    </Router>
  );
}

export default App;
