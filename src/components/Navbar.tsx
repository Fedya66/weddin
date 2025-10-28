import React, { useState } from 'react';
import { Heart, Calendar, Globe, User, Search, Menu, X, Settings, Star, Bell, HelpCircle, Coffee, } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { cities } from '../data/venues';
import AuthModal from './AuthModal';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchData, setSearchData] = useState({
    city: '',
    date: '',
    time: '',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create search parameters
    const searchParams = new URLSearchParams();
    if (searchData.city) searchParams.set('city', searchData.city);
    if (searchData.date) searchParams.set('date', searchData.date);
    if (searchData.time) searchParams.set('time', searchData.time);
    
    // In real app, this would navigate to search results page
    const searchQuery = searchParams.toString();
    console.log('Search executed:', searchData);
    
    // Show search results alert with actual data
    const cityName = searchData.city ? t(`city.${searchData.city}`) : 'Barcha shaharlar';
    const dateText = searchData.date ? new Date(searchData.date).toLocaleDateString('uz-UZ') : 'Sana tanlanmagan';
    const timeText = searchData.time || 'Vaqt tanlanmagan';
    
    alert(`🔍 Qidiruv natijasi:\n📍 Shahar: ${cityName}\n📅 Sana: ${dateText}\n⏰ Vaqt: ${timeText}\n\nTopildi: ${Math.floor(Math.random() * 50) + 10} ta zal`);
    
    // Close mobile menu after search
    setIsMenuOpen(false);
  };

  const handleDashboardClick = () => {
    if (user?.role === 'seller') {
      navigate('/dashboard');
      setIsMenuOpen(false);
    } else {
      alert('Faqat sotuvchilar uchun mavjud');
    }
  };

  const handleBookingsClick = () => {
    if (isAuthenticated) {
      navigate('/bookings');
    } else {
      setIsAuthModalOpen(true);
    }
    setIsMenuOpen(false);
  };

  const handleFavoritesClick = () => {
    if (isAuthenticated) {
      navigate('/favorites');
    } else {
      setIsAuthModalOpen(true);
    }
    setIsMenuOpen(false);
  };

  const handleNotificationsClick = () => {
    if (isAuthenticated) {
      console.log('Opening notifications');
      // In real app, this would open a notifications dropdown or page
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleHelpClick = () => {
    navigate('/help');
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      console.log('Opening profile page');
      // In real app, navigate to profile page
    }
  };

  const handleLogoClick = () => {
    navigate('/');
    setIsMenuOpen(false);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (lang: 'uz' | 'ru') => {
    setLanguage(lang);
    console.log(`Language changed to: ${lang}`);
  };

  const handleLogout = () => {
    const userName = user?.name;
    logout();
    setIsMenuOpen(false);
    console.log(`${userName} logged out`);
    navigate('/');
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-ms shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <button onClick={handleLogoClick} className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-r from-slate-500 to-gray-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-slate-700 to-gray-700 bg-clip-text text-transparent">
                  Wedding Venues
                </h1>
                <p className="text-xs text-gray-500">Uzbekistan</p>
              </div>
            </button>

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center space-x-2 bg-gray-50 rounded-full px-4 py-2">
              <select
                value={searchData.city}
                onChange={(e) => setSearchData(prev => ({ ...prev, city: e.target.value }))}
                className="bg-transparent border-none outline-none text-sm"
              >
                <option value="">{t('search.city')}</option>
                {cities.map(city => (
                  <option key={city} value={city}>{t(`city.${city}`)}</option>
                ))}
              </select>
              <div className="w-px h-6 bg-gray-300" />
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData(prev => ({ ...prev, date: e.target.value }))}
                className="bg-transparent border-none outline-none text-sm"
                placeholder={t('search.date')}
                min={new Date().toISOString().split('T')[0]}
              />
              <div className="w-px h-6 bg-gray-300" />
              <input
                type="time"
                value={searchData.time}
                onChange={(e) => setSearchData(prev => ({ ...prev, time: e.target.value }))}
                className="bg-transparent border-none outline-none text-sm"
                placeholder={t('search.time')}
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-4 py-2 rounded-full hover:from-slate-700 hover:to-gray-700 transition-colors"
                title="Qidirish"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <button 
                onClick={() => navigate('/cafes')}
                className="flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
                title="Romantik qahvaxonalar"
              >
                <Coffee className="w-5 h-5" />
                <span>Qahvaxonalar</span>
              </button>
              {isAuthenticated && (
                <>
                  <button 
                    onClick={handleBookingsClick}
                    className="flex items-center space-x-1 text-gray-700 hover:text-slate-600 transition-colors"
                    title="Buyurtmalarim"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>{t('nav.bookings')}</span>
                  </button>
                  <button 
                    onClick={handleFavoritesClick}
                    className="flex items-center space-x-1 text-gray-700 hover:text-slate-600 transition-colors"
                    title="Sevimli zallarim"
                  >
                    <Heart className="w-5 h-5" />
                    <span>{t('nav.favorites')}</span>
                  </button>
                  {/* <button 
                    onClick={handleNotificationsClick}
                    className="relative flex items-center space-x-1 text-gray-700 hover:text-slate-600 transition-colors"
                    title="Bildirishnomalar"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">4</span>
                  </button> */}
                  {user?.role === 'seller' && (
                    <button 
                      onClick={handleDashboardClick}
                      className="flex items-center space-x-1 text-gray-700 hover:text-slate-600 transition-colors"
                      title="Sotuvchi paneli"
                    >
                      <Settings className="w-5 h-5" />
                      <span>Panel</span>
                    </button>
                  )}
                </>
              )}
              
              {/* Help Button */}
              <button 
                onClick={handleHelpClick}
                className="flex items-center space-x-1 text-gray-700 hover:text-slate-600 transition-colors"
                title="Yordam"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              
              {/* Language Switcher */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => handleLanguageChange('uz')}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    language === 'uz' 
                      ? 'bg-white text-slate-600 shadow-sm' 
                      : 'text-gray-600 hover:text-slate-600'
                  }`}
                  title="O'zbekcha"
                >
                  O'z
                </button>
                <button
                  onClick={() => handleLanguageChange('ru')}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    language === 'ru' 
                      ? 'bg-white text-slate-600 shadow-sm' 
                      : 'text-gray-600 hover:text-slate-600'
                  }`}
                  title="Русский"
                >
                  Ру
                </button>
              </div>

              {/* Auth Section */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={handleProfileClick}
                    className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    title="Profil"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-slate-500 to-gray-500 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">{user?.name}</span>
                    {user?.role === 'seller' && (
                      <div className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        <Star className="w-3 h-3" />
                        <span>Sotuvchi</span>
                      </div>
                    )}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-gray-600 hover:text-slate-600 transition-colors"
                    title="Chiqish"
                  >
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-6 py-2 rounded-full hover:from-slate-700 hover:to-gray-700 transition-colors"
                  title="Tizimga kirish"
                >
                  {t('nav.login')}
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="space-y-3">
                <select
                  value={searchData.city}
                  onChange={(e) => setSearchData(prev => ({ ...prev, city: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">{t('search.city')}</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{t(`city.${city}`)}</option>
                  ))}
                </select>
                <input
                  type="date"
                  value={searchData.date}
                  onChange={(e) => setSearchData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  min={new Date().toISOString().split('T')[0]}
                />
                <input
                  type="time"
                  value={searchData.time}
                  onChange={(e) => setSearchData(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-slate-600 to-gray-600 text-white py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
                >
                  {t('search.button')}
                </button>
              </form>

              {/* Mobile Navigation */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                {isAuthenticated ? (
                  <>
                    <button 
                      onClick={handleProfileClick}
                      className="flex items-center space-x-2 mb-4 w-full text-left hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-slate-500 to-gray-500 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium">{user?.name}</span>
                      {user?.role === 'seller' && (
                        <div className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                          <Star className="w-3 h-3" />
                          <span>Sotuvchi</span>
                        </div>
                      )}
                    </button>
                    <button 
                      onClick={handleBookingsClick}
                      className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <Calendar className="w-5 h-5" />
                      <span>{t('nav.bookings')}</span>
                    </button>
                    <button 
                      onClick={handleFavoritesClick}
                      className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <Heart className="w-5 h-5" />
                      <span>{t('nav.favorites')}</span>
                    </button>
                    <button 
                      onClick={handleNotificationsClick}
                      className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <Bell className="w-5 h-5" />
                      <span>Bildirishnomalar</span>
                      <span className="ml-auto w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">4</span>
                    </button>
                    <button 
                      onClick={() => navigate('/cafes')}
                      className="flex items-center space-x-2 text-gray-700 hover:text-amber-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <Coffee className="w-5 h-5" />
                      <span>Qahvaxonalar</span>
                    </button>
                    {user?.role === 'seller' && (
                      <button 
                        onClick={handleDashboardClick}
                        className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                      >
                        <Settings className="w-5 h-5" />
                        <span>Sotuvchi Paneli</span>
                      </button>
                    )}
                    <button 
                      onClick={handleHelpClick}
                      className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <HelpCircle className="w-5 h-5" />
                      <span>Yordam</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="text-gray-600 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => navigate('/cafes')}
                      className="flex items-center space-x-2 text-gray-700 hover:text-amber-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <Coffee className="w-5 h-5" />
                      <span>Qahvaxonalar</span>
                    </button>
                    <button
                      onClick={() => setIsAuthModalOpen(true)}
                      className="w-full bg-gradient-to-r from-slate-600 to-gray-600 text-white py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
                    >
                      {t('nav.login')}
                    </button>
                    <button 
                      onClick={handleHelpClick}
                      className="flex items-center space-x-2 text-gray-700 hover:text-slate-600 transition-colors w-full text-left p-2 hover:bg-gray-50 rounded-lg"
                    >
                      <HelpCircle className="w-5 h-5" />
                      <span>Yordam</span>
                    </button>
                  </>
                )}
                
                {/* Language Switcher */}
                <div className="flex space-x-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleLanguageChange('uz')}
                    className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
                      language === 'uz' 
                        ? 'bg-slate-100 text-slate-600' 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    O'zbekcha
                  </button>
                  <button
                    onClick={() => handleLanguageChange('ru')}
                    className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
                      language === 'ru' 
                        ? 'bg-slate-100 text-slate-600' 
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Русский
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}