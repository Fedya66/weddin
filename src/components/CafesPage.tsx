import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Import as SortAsc, Grid2x2 as Grid, List, RefreshCw, Coffee, Heart, MapPin, Star, Clock, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { cafes, atmosphereOptions, amenityOptions, cuisineOptions, cities } from '../data/cafes';
import CafeCard from './CafeCard';
import CafeModal from './CafeModal';
import { Cafe } from '../data/cafes';

export default function CafesPage() {
  const { t } = useLanguage();
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'name' | 'featured'>('featured');
  const [filters, setFilters] = useState({
    city: '',
    priceRange: '',
    atmosphere: [] as string[],
    amenities: [] as string[],
    cuisine: [] as string[]
  });
  const [showFilters, setShowFilters] = useState(false);

  // Apply filters and sorting
  let displayCafes = [...cafes];

  // Apply filters
  if (filters.city) {
    displayCafes = displayCafes.filter(cafe => cafe.city === filters.city);
  }
  if (filters.priceRange) {
    displayCafes = displayCafes.filter(cafe => cafe.priceRange === filters.priceRange);
  }
  if (filters.atmosphere.length > 0) {
    displayCafes = displayCafes.filter(cafe => 
      filters.atmosphere.some(atm => cafe.atmosphere.includes(atm))
    );
  }
  if (filters.amenities.length > 0) {
    displayCafes = displayCafes.filter(cafe => 
      filters.amenities.some(amenity => cafe.amenities.includes(amenity))
    );
  }
  if (filters.cuisine.length > 0) {
    displayCafes = displayCafes.filter(cafe => 
      filters.cuisine.some(cuisine => cafe.cuisine.includes(cuisine))
    );
  }

  // Apply sorting
  displayCafes.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price':
        return a.averagePricePerPerson - b.averagePricePerPerson;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'featured':
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleFilterChange = (filterType: string, value: string | string[]) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleArrayFilterToggle = (filterType: 'atmosphere' | 'amenities' | 'cuisine', value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  const clearFilters = () => {
    setFilters({
      city: '',
      priceRange: '',
      atmosphere: [],
      amenities: [],
      cuisine: []
    });
    setSortBy('featured');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const getPriceRangeText = (range: string) => {
    switch (range) {
      case 'budget': return 'Arzon';
      case 'moderate': return 'O\'rtacha';
      case 'expensive': return 'Qimmat';
      default: return '';
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <Coffee className="w-12 h-12 text-amber-600 mr-4" />
              <Heart className="w-8 h-8 text-red-500 fill-current" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Romantik <span className="text-amber-600">Qahvaxonalar</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Sevimli insoningiz bilan birga o'tkazish uchun eng go'zal va romantik qahvaxonalar
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">{cafes.length}</div>
                <div className="text-sm text-gray-600">Qahvaxona</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{cities.length}</div>
                <div className="text-sm text-gray-600">Shahar</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4.6</div>
                <div className="text-sm text-gray-600">O'rtacha Reyting</div>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8"
          >
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              {/* Left Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    showFilters ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span>Filtrlar</span>
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="featured">Tavsiya etilgan</option>
                  <option value="rating">Reyting bo'yicha</option>
                  <option value="price">Narx bo'yicha</option>
                  <option value="name">Nom bo'yicha</option>
                </select>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={clearFilters}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Filtrlarni tozalash"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                  {/* City Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Shahar</label>
                    <select
                      value={filters.city}
                      onChange={(e) => handleFilterChange('city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      <option value="">Barcha shaharlar</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{t(`city.${city}`)}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Narx oralig'i</label>
                    <select
                      value={filters.priceRange}
                      onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      <option value="">Barcha narxlar</option>
                      <option value="budget">Arzon (50-100k)</option>
                      <option value="moderate">O'rtacha (100-200k)</option>
                      <option value="expensive">Qimmat (200k+)</option>
                    </select>
                  </div>

                  {/* Atmosphere Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Atmosfera</label>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {atmosphereOptions.slice(0, 5).map(atmosphere => (
                        <label key={atmosphere} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.atmosphere.includes(atmosphere)}
                            onChange={() => handleArrayFilterToggle('atmosphere', atmosphere)}
                            className="mr-2 text-amber-600"
                          />
                          <span className="text-sm">{atmosphere}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Amenities Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Imkoniyatlar</label>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {amenityOptions.slice(0, 5).map(amenity => (
                        <label key={amenity} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.amenities.includes(amenity)}
                            onChange={() => handleArrayFilterToggle('amenities', amenity)}
                            className="mr-2 text-amber-600"
                          />
                          <span className="text-sm">{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Cuisine Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Oshxona</label>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {cuisineOptions.slice(0, 5).map(cuisine => (
                        <label key={cuisine} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.cuisine.includes(cuisine)}
                            onChange={() => handleArrayFilterToggle('cuisine', cuisine)}
                            className="mr-2 text-amber-600"
                          />
                          <span className="text-sm">{cuisine}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Results Info */}
          <div className="mb-6 text-gray-600">
            <p>
              {displayCafes.length} ta qahvaxona topildi
              {filters.city && ` ${t(`city.${filters.city}`)} shahrida`}
            </p>
          </div>

          {/* Cafes Grid/List */}
          {displayCafes.length === 0 ? (
            <div className="text-center py-12">
              <Coffee className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-4">Hech qanday qahvaxona topilmadi</p>
              <p className="text-gray-400 mb-6">Filtr sozlamalarini o'zgartiring</p>
              <button
                onClick={clearFilters}
                className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-colors"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" 
              : "space-y-6"
            }>
              {displayCafes.map((cafe, index) => (
                <motion.div
                  key={cafe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={viewMode === 'list' ? "max-w-4xl mx-auto" : ""}
                >
                  <CafeCard
                    cafe={cafe}
                    onDetails={setSelectedCafe}
                    viewMode={viewMode}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <CafeModal
        cafe={selectedCafe}
        isOpen={!!selectedCafe}
        onClose={() => setSelectedCafe(null)}
      />
    </>
  );
}