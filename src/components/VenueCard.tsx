import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Users, MapPin, Heart, MessageCircle, Phone, Share2, Bookmark, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Venue } from '../data/venues';
import ContactBadge from './ContactBadge';

interface VenueCardProps {
  venue: Venue;
  onDetails: (venue: Venue) => void;
  viewMode?: 'grid' | 'list';
  isFavorited?: boolean;
}

export default function VenueCard({ venue, onDetails, viewMode = 'grid', isFavorited: propIsFavorited }: VenueCardProps) {
  const { language, t } = useLanguage();
  const [isFavorited, setIsFavorited] = useState(propIsFavorited || false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newFavoriteStatus = !isFavorited;
    setIsFavorited(newFavoriteStatus);
    
    // Update localStorage
    const savedFavorites = localStorage.getItem('favoriteVenues');
    let favoriteIds = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    if (newFavoriteStatus) {
      if (!favoriteIds.includes(venue.id)) {
        favoriteIds.push(venue.id);
      }
    } else {
      favoriteIds = favoriteIds.filter((id: string) => id !== venue.id);
    }
    
    localStorage.setItem('favoriteVenues', JSON.stringify(favoriteIds));
    console.log(`${venue.name} sevimlilar ro'yxatiga ${newFavoriteStatus ? 'qo\'shildi' : 'olib tashlandi'}`);
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    console.log(`${venue.name} saqlangan zallar ro'yxatiga ${isBookmarked ? 'olib tashlandi' : 'qo\'shildi'}`);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Sharing venue: ${venue.name}`);
    
    if (navigator.share) {
      const shareText = `🏛️ ${venue.name}\n📍 ${venue.address}\n👥 ${venue.capacity} kishi\n⭐ ${venue.rating}/5\n💰 ${formatPrice(venue.pricePerHour)} so'm/soat`;
      navigator.share({
        title: venue.name,
        text: shareText,
        url: window.location.href
      });
    } else {
      const shareText = `🏛️ ${venue.name}\n📍 ${venue.address}\n👥 ${venue.capacity} kishi\n⭐ ${venue.rating}/5\n💰 ${formatPrice(venue.pricePerHour)} so'm/soat`;
      navigator.clipboard.writeText(shareText).then(() => {
        console.log('Venue info copied to clipboard');
      });
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Quick view for: ${venue.name}`);
    // Open venue modal directly
    onDetails(venue);
  };

  const handleMessageOwner = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Opening message interface for:', venue.name);
    
    if (venue.contacts?.telegram) {
      const message = `Assalomu alaykum! ${venue.name} zalini band qilish bo'yicha ma'lumot olmoqchiman.`;
      const telegramUrl = `https://t.me/${venue.contacts.telegram.replace('@', '')}?text=${encodeURIComponent(message)}`;
      window.open(telegramUrl, '_blank');
    }
  };

  const handleCallOwner = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (venue.contacts?.phone) {
      console.log(`Calling: ${venue.contacts.phone}`);
      window.open(`tel:${venue.contacts.phone}`, '_self');
    }
  };

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Opening details for: ${venue.name}`);
    onDetails(venue);
  };

  const cardContent = (
    <>
      {/* Image */}
      <div className={`relative ${viewMode === 'grid' ? 'h-48' : 'h-64 lg:h-48'} overflow-hidden`}>
        <img
          src={venue.images[0]}
          alt={language === 'uz' ? venue.name : venue.nameRu}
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
        {venue.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            ⭐ TOP
          </div>
        )}

        {/* Quick Contact Overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3 text-green-600" />
                <span className="font-medium text-gray-900">{venue.contacts?.phone || 'Telefon mavjud emas'}</span>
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
                  className="bg-slate-600 text-white px-2 py-1 rounded text-xs hover:bg-slate-700 transition-colors"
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
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {language === 'uz' ? venue.name : venue.nameRu}
          </h3>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{t(`city.${venue.city}`)}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-1" />
              <span>{venue.capacity}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
              <span>{venue.rating}</span>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mb-4 p-3 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-slate-600" />
              <span className="font-medium text-gray-900">{venue.contacts?.phone || 'Telefon mavjud emas'}</span>
            </div>
            <button 
              onClick={handleMessageOwner}
              className="flex items-center space-x-1 bg-white text-slate-600 px-3 py-1 rounded-full text-xs font-medium hover:bg-slate-50 transition-colors border border-slate-200"
              title="Egasiga xabar yuborish"
            >
              <MessageCircle className="w-3 h-3" />
              <span>Egasiga Xabar</span>
            </button>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="text-2xl font-bold text-gray-900">
            {formatPrice(venue.pricePerHour)} <span className="text-sm text-gray-600">{t('common.uzs')}</span>
          </div>
          <div className="text-sm text-gray-600">
            {t('venue.from')} {t('venue.per_hour')}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={handleDetailsClick}
            className="flex-1 bg-gradient-to-r from-slate-600 to-gray-600 text-white py-2 px-4 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors font-medium"
            title="Batafsil ma'lumot"
          >
            {t('venue.details')}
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
        onClick={() => onDetails(venue)}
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
      onClick={() => onDetails(venue)}
    >
      {cardContent}
    </motion.div>
  );
}