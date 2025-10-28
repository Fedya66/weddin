import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MapPin, ChevronLeft, ChevronRight, Phone, Mail, MessageCircle, Instagram, Clock, Coffee, Calendar, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Cafe } from '../data/cafes';

interface CafeModalProps {
  cafe: Cafe | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CafeModal({ cafe, isOpen, onClose }: CafeModalProps) {
  const { language, t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    guests: 2,
    specialRequests: '',
    guestName: '',
    guestPhone: '',
  });

  if (!cafe) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % cafe.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + cafe.images.length) % cafe.images.length);
  };

  const handleBookTable = () => {
    const bookingDetails = {
      cafe: cafe.name,
      date: bookingData.date,
      time: bookingData.time,
      guests: bookingData.guests,
      specialRequests: bookingData.specialRequests,
      guestName: bookingData.guestName,
      guestPhone: bookingData.guestPhone,
    };
    
    console.log('Table booking details:', bookingDetails);
    
    // Simulate booking confirmation
    const bookingId = Date.now().toString();
    console.log(`Booking confirmed with ID: ${bookingId}`);
    
    // Reset form
    setBookingData({
      date: '',
      time: '',
      guests: 2,
      specialRequests: '',
      guestName: '',
      guestPhone: '',
    });
    
    onClose();
  };

  const handleQuickCall = () => {
    if (cafe.contacts?.phone) {
      window.open(`tel:${cafe.contacts.phone}`, '_self');
    }
  };

  const handleQuickMessage = () => {
    if (cafe.contacts?.telegram) {
      const message = `Assalomu alaykum! ${cafe.name} qahvaxonasida stol band qilish bo'yicha ma'lumot olmoqchiman.`;
      window.open(`https://t.me/${cafe.contacts.telegram.replace('@', '')}?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  const openMap = () => {
    if (cafe.coordinates) {
      const url = `https://www.google.com/maps?q=${cafe.coordinates.lat},${cafe.coordinates.lng}`;
      window.open(url, '_blank');
    } else {
      const searchQuery = encodeURIComponent(`${cafe.name} ${cafe.address}`);
      const url = `https://www.google.com/maps/search/${searchQuery}`;
      window.open(url, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Coffee className="w-6 h-6 text-amber-600 mr-2" />
                  {language === 'uz' ? cafe.name : cafe.nameRu}
                </h2>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{language === 'uz' ? cafe.address : cafe.addressRu}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    <span>{cafe.rating}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 p-6">
              {/* Left Column - Cafe Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Gallery */}
                <div className="relative">
                  <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden">
                    <img
                      src={cafe.images[currentImageIndex]}
                      alt={language === 'uz' ? cafe.name : cafe.nameRu}
                      className="w-full h-full object-cover"
                    />
                    {cafe.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  {cafe.images.length > 1 && (
                    <div className="flex space-x-2 mt-3">
                      {cafe.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentImageIndex ? 'bg-amber-600' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Tavsif</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {language === 'uz' ? cafe.description : cafe.descriptionRu}
                  </p>
                </div>

                {/* Atmosphere & Amenities */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Atmosfera</h3>
                    <div className="flex flex-wrap gap-2">
                      {(language === 'uz' ? cafe.atmosphere : cafe.atmosphereRu).map((atm, index) => (
                        <span key={index} className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                          {atm}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Imkoniyatlar</h3>
                    <div className="space-y-2">
                      {(language === 'uz' ? cafe.amenities : cafe.amenitiesRu).map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cuisine */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Oshxona</h3>
                  <div className="flex flex-wrap gap-2">
                    {(language === 'uz' ? cafe.cuisine : cafe.cuisineRu).map((cuisine, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {cuisine}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Working Hours */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Ish Vaqti</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {Object.entries(cafe.workingHours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between">
                        <span className="capitalize text-gray-600">
                          {day === 'monday' && 'Dushanba'}
                          {day === 'tuesday' && 'Seshanba'}
                          {day === 'wednesday' && 'Chorshanba'}
                          {day === 'thursday' && 'Payshanba'}
                          {day === 'friday' && 'Juma'}
                          {day === 'saturday' && 'Shanba'}
                          {day === 'sunday' && 'Yakshanba'}
                        </span>
                        <span className="font-medium">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact & Location */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Aloqa va Joylashuv</h3>
                  
                  {/* Map Placeholder */}
                  <div 
                    onClick={openMap}
                    className="bg-gray-100 rounded-xl h-48 mb-4 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
                  >
                    <div className="text-center text-gray-600">
                      <MapPin className="w-8 h-8 mx-auto mb-2" />
                      <div className="font-medium">Xaritada Ko'rish</div>
                      <div className="text-sm">{language === 'uz' ? cafe.address : cafe.addressRu}</div>
                      <div className="text-xs mt-1 text-gray-500">Xaritani ochish uchun bosing</div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-3">
                    {cafe.contacts.phone && (
                      <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                        <Phone className="w-5 h-5 text-green-600" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{cafe.contacts.phone}</div>
                          <div className="text-sm text-gray-600">Telefon</div>
                        </div>
                        <button
                          onClick={handleQuickCall}
                          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-colors text-sm"
                        >
                          Qo'ng'iroq
                        </button>
                      </div>
                    )}

                    {cafe.contacts.telegram && (
                      <div className="flex items-center space-x-3 p-3 bg-sky-50 rounded-lg">
                        <MessageCircle className="w-5 h-5 text-sky-600" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">@{cafe.contacts.telegram.replace('@', '')}</div>
                          <div className="text-sm text-gray-600">Telegram</div>
                        </div>
                        <button
                          onClick={handleQuickMessage}
                          className="bg-sky-500 text-white px-3 py-1 rounded-lg hover:bg-sky-600 transition-colors text-sm"
                        >
                          Xabar
                        </button>
                      </div>
                    )}

                    {cafe.contacts.email && (
                      <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{cafe.contacts.email}</div>
                          <div className="text-sm text-gray-600">Email</div>
                        </div>
                      </div>
                    )}

                    {cafe.contacts.instagram && (
                      <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-lg">
                        <Instagram className="w-5 h-5 text-pink-600" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">@{cafe.contacts.instagram.replace('@', '')}</div>
                          <div className="text-sm text-gray-600">Instagram</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Booking */}
              <div className="space-y-6">
                {/* Pricing */}
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {formatPrice(cafe.averagePricePerPerson)} <span className="text-sm">so'm</span>
                  </div>
                  <div className="text-sm text-gray-600">Bir kishi uchun o'rtacha</div>
                </div>

                {/* Booking Form */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Stol Band Qilish
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Ismingiz
                      </label>
                      <input
                        type="text"
                        value={bookingData.guestName}
                        onChange={(e) => setBookingData(prev => ({ ...prev, guestName: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="To'liq ismingiz"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Telefon raqam
                      </label>
                      <input
                        type="tel"
                        value={bookingData.guestPhone}
                        onChange={(e) => setBookingData(prev => ({ ...prev, guestPhone: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Sana
                      </label>
                      <input
                        type="date"
                        value={bookingData.date}
                        onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vaqt
                      </label>
                      <input
                        type="time"
                        value={bookingData.time}
                        onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <Users className="w-4 h-4 inline mr-1" />
                        Mehmonlar soni
                      </label>
                      <select
                        value={bookingData.guests}
                        onChange={(e) => setBookingData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      >
                        <option value={2}>2 kishi</option>
                        <option value={4}>4 kishi</option>
                        <option value={6}>6 kishi</option>
                        <option value={8}>6+ kishi</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Maxsus so'rovlar
                      </label>
                      <textarea
                        value={bookingData.specialRequests}
                        onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Masalan: Tinch burchak, yubiley bayrami, stol ustida gullar..."
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Tezkor Aloqa</h4>
                  <div className="space-y-2">
                    <button 
                      onClick={handleQuickCall}
                      className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Qo'ng'iroq Qilish</span>
                    </button>
                    <button 
                      onClick={handleQuickMessage}
                      className="w-full bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors font-medium flex items-center justify-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Telegram</span>
                    </button>
                  </div>
                </div>

                {/* Book Table Button */}
                <button 
                  onClick={handleBookTable}
                  disabled={!bookingData.date || !bookingData.time || !bookingData.guestName || !bookingData.guestPhone}
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Stol Band Qilish
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}