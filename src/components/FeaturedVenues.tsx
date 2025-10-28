import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, SortAsc, Grid, List, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { venues } from '../data/venues';
import VenueCard from './VenueCard';
import VenueModal from './VenueModal';
import { Venue } from '../data/venues';

export default function FeaturedVenues() {
  const { t } = useLanguage();
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'capacity' | 'name'>('rating');
  const [filterCity, setFilterCity] = useState<string>('');
  
  const featuredVenues = venues.filter(venue => venue.featured);
  const allVenues = venues;
  
  // Apply filters and sorting
  let displayVenues = showAll ? allVenues : featuredVenues;
  
  // Filter by city
  if (filterCity) {
    displayVenues = displayVenues.filter(venue => venue.city === filterCity);
  }
  
  // Sort venues
  displayVenues = [...displayVenues].sort((a, b) => {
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

  const handleShowAll = () => {
    setShowAll(true);
    console.log('Showing all venues');
  };

  const handleShowFeatured = () => {
    setShowAll(false);
    console.log('Showing featured venues only');
  };

  const handleRefresh = () => {
    console.log('Refreshing venues list');
    setFilterCity('');
    setSortBy('rating');
    setShowAll(false);
  };

  const handleFilter = () => {
    console.log('Filter settings:', { filterCity, sortBy, viewMode, count: displayVenues.length });
  };

  const handleSort = (newSortBy: typeof sortBy) => {
    setSortBy(newSortBy);
    console.log(`Sorting by: ${newSortBy}`);
  };

  const cities = [...new Set(venues.map(venue => venue.city))];

  return (
    <>
      <section id="featured-venues" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {showAll ? 'Barcha' : 'Mashhur'} <span className="text-slate-600">Zallar</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              {showAll 
                ? 'O\'zbekiston bo\'ylab barcha mavjud to\'y zallari'
                : 'Eng yaxshi reytingga ega bo\'lgan va mijozlar tomonidan tavsiya qilingan zallar'
              }
            </p>
            
            {/* Filter and View Controls */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
              {/* Left Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={handleShowFeatured}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    !showAll 
                      ? 'bg-slate-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Mashhur Zallar ({featuredVenues.length})
                </button>
                <button
                  onClick={handleShowAll}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    showAll 
                      ? 'bg-slate-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Barcha Zallar ({allVenues.length})
                </button>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                {/* City Filter */}
                <select
                  value={filterCity}
                  onChange={(e) => setFilterCity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Barcha shaharlar</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{t(`city.${city}`)}</option>
                  ))}
                </select>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value as typeof sortBy)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="rating">Reyting bo'yicha</option>
                  <option value="price">Narx bo'yicha</option>
                  <option value="capacity">Sig'im bo'yicha</option>
                  <option value="name">Nom bo'yicha</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-slate-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                    title="Grid ko'rinish"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-slate-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                    title="Ro'yxat ko'rinish"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Filter Button */}
                <button
                  onClick={handleFilter}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Filtr sozlamalari"
                >
                  <Filter className="w-4 h-4" />
                </button>

                {/* Refresh Button */}
                <button
                  onClick={handleRefresh}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Yangilash"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Results Info */}
          <div className="mb-6 text-center text-gray-600">
            <p>
              {displayVenues.length} ta zal topildi
              {filterCity && ` ${t(`city.${filterCity}`)} shahrida`}
              {sortBy !== 'rating' && ` (${sortBy} bo'yicha saralangan)`}
            </p>
          </div>

          {/* Venues Grid/List */}
          <div className={viewMode === 'grid' 
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" 
            : "space-y-6"
          }>
            {displayVenues.map((venue, index) => (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={viewMode === 'list' ? "max-w-4xl mx-auto" : ""}
              >
                <VenueCard
                  venue={venue}
                  onDetails={setSelectedVenue}
                  viewMode={viewMode}
                />
              </motion.div>
            ))}
          </div>

          {displayVenues.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="w-16 h-16 mx-auto" />
              </div>
              <p className="text-gray-500 text-lg mb-4">Hech qanday zal topilmadi</p>
              <p className="text-gray-400 mb-6">Filtr sozlamalarini o'zgartiring yoki boshqa shaharni tanlang</p>
              <button
                onClick={handleRefresh}
                className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition-colors"
              >
                Filtrlarni tozalash
              </button>
            </div>
          )}

          {/* Load More Button */}
          {showAll && displayVenues.length > 0 && displayVenues.length < allVenues.length && (
            <div className="text-center mt-12">
              <button
                onClick={() => console.log('Loading more venues...')}
                className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-8 py-3 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors font-medium"
              >
                Ko'proq yuklash
              </button>
            </div>
          )}
        </div>
      </section>

      <VenueModal
        venue={selectedVenue}
        isOpen={!!selectedVenue}
        onClose={() => setSelectedVenue(null)}
      />
    </>
  );
}