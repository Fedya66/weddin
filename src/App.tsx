import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedVenues from './components/FeaturedVenues';
import CafesPage from './components/CafesPage';
import SellerDashboard from './components/SellerDashboard';
import FavoritesPage from './components/FavoritesPage';
import BookingsPage from './components/BookingsPage';
import HelpPage from './components/HelpPage';
import Footer from './components/Footer';
import { useAuth } from './contexts/AuthContext';

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <FeaturedVenues />
    </div>
  );
}

function AppContent() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cafes" element={<CafesPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/help" element={<HelpPage />} />
        {user?.role === 'seller' && (
          <Route path="/dashboard" element={<SellerDashboard />} />
        )}
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;