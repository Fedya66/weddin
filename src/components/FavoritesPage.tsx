import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Trash2, Phone, MessageCircle, MapPin, Users, Star, Filter, SortAsc } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { venues, Venue } from '../data/venues';
import VenueCard from './VenueCard';
import VenueModal from './VenueModal';

export default function FavoritesPage() {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [favoriteVenues, setFavoriteVenues] = useState<Venue[]>([]);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'price' | 'capacity'>('rating');
  const [filterCity, setFilterCity] = useState<string>('');

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favoriteVenues');
    if (savedFavorites) {
      const favoriteIds = JSON.parse(savedFavorites);
      const favorites = venues.filter(venue => favoriteIds.includes(venue.id));
      setFavoriteVenues(favorites);
    }
  }, []);

  const removeFavorite = (venueId: string) => {
    const updatedFavorites = favoriteVenues.filter(venue => venue.id !== venueId);
    setFavoriteVenues(updatedFavorites);
    
    // Update localStorage
    const favoriteIds = updatedFavorites.map(venue => venue.id);
    localStorage.setItem('favoriteVenues', JSON.stringify(favoriteIds));
  };

  const clearAllFavorites = () => {
    setFavoriteVenues([]);
    localStorage.removeItem('favoriteVenues');
  };

  // Apply filters and sorting
  let displayVenues = [...favoriteVenues];
  
  if (filterCity) {
    displayVenues = displayVenues.filter(venue => venue.city === filterCity);
  }
  
  displayVenues.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price':
        return a.pricePerHour - b.pricePerHour;
      case 'capacity':
        return b.capacity - a.capacity;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const cities = [...new Set(favoriteVenues.map(venue => venue.city))];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Mening Yoqtirganlarim
            </h1>
            <p className="text-gray-600 mb-8">
              Sevimli zallaringizni ko'rish uchun tizimga kiring
            </p>
            <button className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-8 py-3 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors">
              Tizimga Kirish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
                  <Heart className="w-8 h-8 text-red-500 mr-3 fill-current" />
                  Mening Yoqtirganlarim
                </h1>
                <p className="text-gray-600">
                  Siz yoqtirgan {favoriteVenues.length} ta zal
                </p>
              </div>
              
              {favoriteVenues.length > 0 && (
                <button
                  onClick={clearAllFavorites}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Hammasini O'chirish</span>
                </button>
              )}
            </div>
          </motion.div>

          {favoriteVenues.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Hali sevimli zallaringiz yo'q
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Yoqtirgan zallaringizni bu yerda ko'rishingiz mumkin. 
                Zal kartasidagi yurak belgisini bosib sevimlilar ro'yxatiga qo'shing.
              </p>
              <button
                onClick={() => window.history.back()}
                className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-8 py-3 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
              >
                Zallarni Ko'rish
              </button>
            </motion.div>
          ) : (
            <>
              {/* Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8"
              >
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Filter className="w-5 h-5 text-gray-500" />
                      <span className="font-medium text-gray-700">Filtrlar:</span>
                    </div>
                    
                    <select
                      value={filterCity}
                      onChange={(e) => setFilterCity(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    >
                      <option value="">Barcha shaharlar</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{t(`city.${city}`)}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <SortAsc className="w-5 h-5 text-gray-500" />
                      <span className="font-medium text-gray-700">Saralash:</span>
                    </div>
                    
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    >
                      <option value="rating">Reyting bo'yicha</option>
                      <option value="price">Narx bo'yicha</option>
                      <option value="capacity">Sig'im bo'yicha</option>
                      <option value="name">Nom bo'yicha</option>
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Results Info */}
              <div className="mb-6 text-gray-600">
                <p>
                  {displayVenues.length} ta sevimli zal
                  {filterCity && ` ${t(`city.${filterCity}`)} shahrida`}
                </p>
              </div>

              {/* Venues Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayVenues.map((venue, index) => (
                  <motion.div
                    key={venue.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <VenueCard
                      venue={venue}
                      onDetails={setSelectedVenue}
                      isFavorited={true}
                    />
                    
                    {/* Remove from favorites button */}
                    <button
                      onClick={() => removeFavorite(venue.id)}
                      className="absolute top-3 left-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                      title="Sevimlilardan olib tashlash"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>

              {displayVenues.length === 0 && filterCity && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Filter className="w-16 h-16 mx-auto" />
                  </div>
                  <p className="text-gray-500 text-lg mb-4">
                    {t(`city.${filterCity}`)} shahrida sevimli zallar topilmadi
                  </p>
                  <button
                    onClick={() => setFilterCity('')}
                    className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    Barcha sevimlilarni ko'rish
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <VenueModal
        venue={selectedVenue}
        isOpen={!!selectedVenue}
        onClose={() => setSelectedVenue(null)}
      />
    </>
  );
}