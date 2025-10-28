import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, ArrowRight, Play, Coffee, Building } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSearchClick = () => {
    // Scroll to featured venues section
    const featuredSection = document.querySelector('#featured-venues');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If section not found, scroll down a bit
      window.scrollBy({ top: 800, behavior: 'smooth' });
    }
    console.log('Search button clicked - scrolling to venues');
  };

  const handleWatchDemo = () => {
    console.log('Opening demo video');
    // In real app, this would open a video modal or navigate to video page
  };

  const handleExploreCafes = () => {
    navigate('/cafes');
  };

  const handleLocationClick = (city: string) => {
    console.log(`Location clicked: ${city}`);
    // In real app, this would filter venues by city and scroll to results
    const featuredSection = document.querySelector('#featured-venues');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCapacityClick = () => {
    console.log('Capacity info clicked');
    // In real app, this would show capacity filter options
    const featuredSection = document.querySelector('#featured-venues');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-slate-400 to-gray-400 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 left-32 w-40 h-40 bg-gradient-to-r from-gray-400 to-slate-400 rounded-full blur-3xl"></div>
      </div>

      {/* Uzbek Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <pattern id="uzbek-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="3" fill="currentColor" opacity="0.3"/>
              <path d="M10,5 L15,10 L10,15 L5,10 Z" fill="currentColor" opacity="0.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#uzbek-pattern)" className="text-slate-600"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-700 via-gray-700 to-blue-700 bg-clip-text text-transparent">
                  {t('hero.title')}
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                onClick={() => handleLocationClick('Toshkent')}
                className="text-center hover:bg-white/50 p-3 rounded-lg transition-colors cursor-pointer"
                title="Zallar haqida ma'lumot"
              >
                <div className="text-3xl font-bold text-slate-700">500+</div>
                <div className="text-sm text-gray-600">Zallar</div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => alert('🎉 50,000+ muvaffaqiyatli to\'y marosimlari o\'tkazildi!\n\n📈 Yillik o\'sish: +25%\n⭐ Mijozlar mamnunligi: 98%\n🏆 Eng yaxshi platformamiz!')}
                className="text-center hover:bg-white/50 p-3 rounded-lg transition-colors cursor-pointer"
                title="To'ylar statistikasi"
              >
                <div className="text-3xl font-bold text-gray-700">50K+</div>
                <div className="text-sm text-gray-600">To'ylar</div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => alert('🏙️ Mavjud shaharlar:\n\n🌟 Toshkent - 300 zal\n🏛️ Samarqand - 80 zal\n🕌 Buxoro - 60 zal\n🌸 Andijon - 40 zal\n🌿 Namangan - 35 zal\n🍇 Farg\'ona - 30 zal\n\n+ 4 ta boshqa shahar')}
                className="text-center hover:bg-white/50 p-3 rounded-lg transition-colors cursor-pointer"
                title="Shaharlar ro'yxati"
              >
                <div className="text-3xl font-bold text-blue-700">10</div>
                <div className="text-sm text-gray-600">Shahar</div>
              </motion.button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearchClick}
                className="group bg-gradient-to-r from-slate-600 to-gray-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-slate-700 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <Building className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>{t('hero.cta')}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExploreCafes}
                className="group bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <Coffee className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Qahvaxonalar</span>
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - 3D Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-96 lg:h-[500px]">
              {/* Main Wedding Image */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
                onClick={() => alert('🖼️ Zal galereyasi:\n\n📸 500+ professional fotosurat\n🎥 Virtual tur mavjud\n🌟 360° ko\'rinish\n📱 Mobil ilovada ko\'rish\n\n👆 Batafsil ko\'rish uchun zalni tanlang')}
                title="Zal galereyasini ko'rish"
              >
                <img
                  src="https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Wedding Venue"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </motion.div>

              {/* Floating Elements */}
              <motion.button
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                onClick={() => alert('💍 Nikoh xizmatlari:\n\n👰 Kelin liboslari\n🤵 Kuyov kostyumlari\n💐 Gul bezaklari\n📸 Fotografiya\n🎵 Musiqa\n\n💎 Premium paketlar mavjud!')}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                title="Nikoh xizmatlari"
              >
                <span className="text-2xl">💍</span>
              </motion.button>

              <motion.button
                animate={{ 
                  y: [0, -10, 0],
                  x: [0, 5, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 2
                }}
                onClick={() => alert('🌹 Bezak xizmatlari:\n\n🎈 Sharlar\n🕯️ Shamlar\n🌸 Gul kompozitsiyalari\n✨ Yoritish\n🎭 Tema bezaklari\n\n🎨 Individual dizayn!')}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-gray-400 to-slate-400 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                title="Bezak xizmatlari"
              >
                <span className="text-xl">🌹</span>
              </motion.button>

              <motion.button
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 7, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
                onClick={() => alert('🥂 Ichimlik xizmatlari:\n\n🍾 Shampan\n🍷 Vino\n🥤 Alkogolsiz ichimliklar\n☕ Qahva va choy\n🧊 Muzli ichimliklar\n\n🍹 Barmen xizmati!')}
                className="absolute top-1/2 -right-6 w-14 h-14 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                title="Ichimlik xizmatlari"
              >
                <span className="text-lg">🥂</span>
              </motion.button>

              {/* Info Cards */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                onClick={() => handleLocationClick('Toshkent')}
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:bg-white hover:shadow-xl transition-all cursor-pointer"
                title="Toshkent zallari"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-slate-500 to-gray-500 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Toshkent</div>
                    <div className="text-sm text-gray-600">300+ Zallar</div>
                  </div>
                </div>
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                onClick={handleCapacityClick}
                className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:bg-white hover:shadow-xl transition-all cursor-pointer"
                title="Sig'im ma'lumotlari"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">500 kishi</div>
                    <div className="text-sm text-gray-600">Sig'im</div>
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}