import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Users, MapPin, Heart, MessageCircle, Phone, Share2, Bookmark, Eye, Clock, Coffee } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Cafe } from '../data/cafes';

interface CafeCardProps {
  cafe: Cafe;
  onDetails: (cafe: Cafe) => void;
  viewMode?: 'grid' | 'list';
  isFavorited?: boolean;
}

export default function CafeCard({ cafe, onDetails, viewMode = 'grid', isFavorited: propIsFavorited }: CafeCardProps) {
  const { language, t } = useLanguage();
  const [isFavorited, setIsFavorited] = useState(propIsFavorited || false);
  const [isBookmarked, setIsBookmarked] = useState(false);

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

  const getPriceRangeColor = (range: string) => {
    switch (range) {
      case 'budget': return 'text-green-600 bg-green-100';
      case 'moderate': return 'text-amber-600 bg-amber-100';
      case 'expensive': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newFavoriteStatus = !isFavorited;
    setIsFavorited(newFavoriteStatus);
    const savedFavorites = localStorage.getItem('favoriteCafes');
    let favoriteIds = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    if (newFavoriteStatus) {
      if (!favoriteIds.includes(cafe.id)) {
        favoriteIds.push(cafe.id);
      }
    } else {
      favoriteIds = favoriteIds.filter((id: string) => id !== cafe.id);
    }
    
    localStorage.setItem('favoriteCafes', JSON.stringify(favoriteIds));
    console.log(`${cafe.name} sevimlilar ro'yxatiga ${newFavoriteStatus ? 'qo\'shildi' : 'olib tashlandi'}`);
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    console.log(`${cafe.name} saqlangan qahvaxonalar ro'yxatiga ${isBookmarked ? 'olib tashlandi' : 'qo\'shildi'}`);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Sharing cafe: ${cafe.name}`);
    
    if (navigator.share) {
      const shareText = `☕ ${cafe.name}\n📍 ${cafe.address}\n⭐ ${cafe.rating}/5\n💰 ${formatPrice(cafe.averagePricePerPerson)} so'm/kishi`;
      navigator.share({
        title: cafe.name,
        text: shareText,
        url: window.location.href
      });
    } else {
      const shareText = `☕ ${cafe.name}\n📍 ${cafe.address}\n⭐ ${cafe.rating}/5\n💰 ${formatPrice(cafe.averagePricePerPerson)} so'm/kishi`;
      navigator.clipboard.writeText(shareText).then(() => {
        console.log('Cafe info copied to clipboard');
      });
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Quick view for: ${cafe.name}`);
    onDetails(cafe);
  };

  const handleMessageOwner = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Opening message interface for:', cafe.name);
    
    if (cafe.contacts?.telegram) {
      const message = `Assalomu alaykum! ${cafe.name} qahvaxonasida stol band qilish bo'yicha ma'lumot olmoqchiman.`;
      const telegramUrl = `https://t.me/${cafe.contacts.telegram.replace('@', '')}?text=${encodeURIComponent(message)}`;
      window.open(telegramUrl, '_blank');
    }
  };

  const handleCallOwner = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cafe.contacts?.phone) {
      console.log(`Calling: ${cafe.contacts.phone}`);
      window.open(`tel:${cafe.contacts.phone}`, '_self');
    }
  };

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Opening details for: ${cafe.name}`);
    onDetails(cafe);
  };

  const cardContent = (
    <>
      {/* Image */}
      <div className={`relative ${viewMode === 'grid' ? 'h-48' : 'h-64 lg:h-48'} overflow-hidden`}>
        <img
          src={cafe.images[0]}
          alt={language === 'uz' ? cafe.name : cafe.nameRu}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <button 
            onClick={handleFavoriteClick}
            className={`w-8 h-8 backdrop-blur-sm rounded-full flex items-center justify-center transition-all ${
              isFavorited 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
            }`}
            title={isFavorited ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
          >
            <Heart className={`w-4 h-4 transition-all ${isFavorited ? 'fill-current' : ''}`} />
          </button>
          
          <button 
            onClick={handleBookmarkClick}
            className={`w-8 h-8 backdrop-blur-sm rounded-full flex items-center justify-center transition-all ${
              isBookmarked 
                ? 'bg-blue-500 text-white' 
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-blue-500'
            }`}
            title={isBookmarked ? "Saqlangandan olib tashlash" : "Saqlash"}
          >
            <Bookmark className={`w-4 h-4 transition-all ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
          
          <button 
            onClick={handleShareClick}
            className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
            title="Baham ko'rish"
          >
            <Share2 className="w-4 h-4 text-gray-600" />
          </button>
          
          <button 
            onClick={handleQuickViewClick}
            className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
            title="Tezkor ko'rish"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Featured Badge */}
        {cafe.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            ⭐ TOP
          </div>
        )}

        {/* Price Range Badge */}
        <div className="absolute bottom-3 left-3">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceRangeColor(cafe.priceRange)}`}>
            {getPriceRangeText(cafe.priceRange)}
          </div>
        </div>

        {/* Quick Contact Overlay */}
        <div className="absolute bottom-3 right-3 left-16">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3 text-green-600" />
                <span className="font-medium text-gray-900">{cafe.contacts?.phone || 'Telefon mavjud emas'}</span>
              </div>
              <div className="flex space-x-1">
                <button 
                  onClick={handleCallOwner}
                  className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                  title="Qo'ng'iroq qilish"
                >
                  Qo'ng'iroq
                </button>
                <button 
                  onClick={handleMessageOwner}
                  className="bg-amber-600 text-white px-2 py-1 rounded text-xs hover:bg-amber-700 transition-colors"
                  title="Xabar yuborish"
                >
                  Xabar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center">
            <Coffee className="w-4 h-4 text-amber-600 mr-2" />
            {language === 'uz' ? cafe.name : cafe.nameRu}
          </h3>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{language === 'uz' ? cafe.district : cafe.districtRu}, {t(`city.${cafe.city}`)}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
              <span>{cafe.rating}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-1" />
              <span>09:00-23:00</span>
            </div>
          </div>
        </div>

        {/* Atmosphere Tags */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {cafe.atmosphere.slice(0, 3).map((atm, index) => (
              <span key={index} className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs">
                {atm}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="mb-4 p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-amber-600" />
              <span className="font-medium text-gray-900">{cafe.contacts?.phone || 'Telefon mavjud emas'}</span>
            </div>
            <button 
              onClick={handleMessageOwner}
              className="flex items-center space-x-1 bg-white text-amber-600 px-3 py-1 rounded-full text-xs font-medium hover:bg-amber-50 transition-colors border border-amber-200"
              title="Egasiga xabar yuborish"
            >
              <MessageCircle className="w-3 h-3" />
              <span>Xabar Yuborish</span>
            </button>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="text-2xl font-bold text-gray-900">
            {formatPrice(cafe.averagePricePerPerson)} <span className="text-sm text-gray-600">so'm</span>
          </div>
          <div className="text-sm text-gray-600">
            Bir kishi uchun o'rtacha
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={handleDetailsClick}
            className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 px-4 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-colors font-medium"
            title="Batafsil ma'lumot"
          >
            Batafsil Ko'rish
          </button>
        </div>
      </div>
    </>
  );

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
        onClick={() => onDetails(cafe)}
      >
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            {cardContent}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
      onClick={() => onDetails(cafe)}
    >
      {cardContent}
    </motion.div>
  );
}