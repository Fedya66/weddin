import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Users, MapPin, ChevronLeft, ChevronRight, ShoppingCart, Plus, Minus, Phone, Mail, MessageCircle, Instagram, Flag, Calendar, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Venue } from '../data/venues';
import { foodItems, FoodItem } from '../data/venues';
import ContactBadge from './ContactBadge';

interface VenueModalProps {
  venue: Venue | null;
  isOpen: boolean;
  onClose: () => void;
}

interface CartItem extends FoodItem {
  quantity: number;
}

const foodCategories = ['appetizers', 'mains', 'desserts', 'beverages'] as const;

export default function VenueModal({ venue, isOpen, onClose }: VenueModalProps) {
  const { language, t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('appetizers');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: 4,
    guests: 100,
  });

  if (!venue) return null;

  const venueFood = foodItems.filter(item => item.venueId === venue.id);
  const categoryFood = venueFood.filter(item => item.category === activeCategory);

  const addToCart = (item: FoodItem) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === item.id);
      if (existing) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(cartItem =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      }
      return prev.filter(cartItem => cartItem.id !== itemId);
    });
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalBookingCost = () => {
    const venueCost = venue.pricePerHour * bookingData.duration;
    const foodCost = getCartTotal();
    return venueCost + foodCost;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % venue.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + venue.images.length) % venue.images.length);
  };

  const handleBookNow = () => {
    const bookingDetails = {
      venue: venue.name,
      date: bookingData.date,
      time: bookingData.time,
      duration: bookingData.duration,
      guests: bookingData.guests,
      venueCost: venue.pricePerHour * bookingData.duration,
      foodItems: cart,
      foodCost: getCartTotal(),
      totalCost: getTotalBookingCost(),
    };
    
    console.log('Booking details:', bookingDetails);
    alert(`Buyurtma tasdiqlandi!\nZal: ${venue.name}\nSana: ${bookingData.date}\nVaqt: ${bookingData.time}\nJami: ${formatPrice(getTotalBookingCost())} so'm`);
  };

  const handleQuickCall = () => {
    if (venue.contacts?.phone) {
      window.open(`tel:${venue.contacts.phone}`, '_self');
    } else {
      alert('Telefon raqam mavjud emas');
    }
  };

  const handleQuickMessage = () => {
    if (venue.contacts?.telegram) {
      window.open(`https://t.me/${venue.contacts.telegram.replace('@', '')}`, '_blank');
    } else {
      alert('Telegram mavjud emas');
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
                <h2 className="text-2xl font-bold text-gray-900">
                  {language === 'uz' ? venue.name : venue.nameRu}
                </h2>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{language === 'uz' ? venue.address : venue.addressRu}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{venue.capacity} {t('venue.capacity')}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    <span>{venue.rating}</span>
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
              {/* Left Column - Venue Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Gallery */}
                <div className="relative">
                  <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden">
                    <img
                      src={venue.images[currentImageIndex]}
                      alt={language === 'uz' ? venue.name : venue.nameRu}
                      className="w-full h-full object-cover"
                    />
                    {venue.images.length > 1 && (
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
                  {venue.images.length > 1 && (
                    <div className="flex space-x-2 mt-3">
                      {venue.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentImageIndex ? 'bg-slate-600' : 'bg-gray-300'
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
                    {language === 'uz' ? venue.description : venue.descriptionRu}
                  </p>
                </div>

                {/* Contact & Location Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Aloqa va Joylashuv</h3>
                  
                  {/* Interactive Map Placeholder */}
                  <div className="bg-gray-100 rounded-xl h-48 mb-4 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-8 h-8 mx-auto mb-2" />
                      <div className="font-medium">Interaktiv Xarita</div>
                      <div className="text-sm">{language === 'uz' ? venue.address : venue.addressRu}</div>
                      <div className="text-xs mt-1 text-gray-500">Xaritani ochish uchun bosing</div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <ContactBadge
                    phone={venue.contacts?.phone}
                    email={venue.contacts?.email}
                    telegram={venue.contacts?.telegram}
                    instagram={venue.contacts?.instagram}
                    showReportButton={true}
                  />
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Imkoniyatlar</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {(language === 'uz' ? venue.amenities : venue.amenitiesRu).map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Food Menu */}
                {venueFood.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Taom Buyurtmasi</h3>
                    
                    {/* Category Tabs */}
                    <div className="flex space-x-2 mb-4 overflow-x-auto">
                      {foodCategories.map(category => (
                        <button
                          key={category}
                          onClick={() => setActiveCategory(category)}
                          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                            activeCategory === category
                              ? 'bg-slate-600 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {t(`food.${category}`)}
                        </button>
                      ))}
                    </div>

                    {/* Food Items */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      {categoryFood.map(item => (
                        <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex space-x-3">
                            <img
                              src={item.image}
                              alt={language === 'uz' ? item.name : item.nameRu}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">
                                {language === 'uz' ? item.name : item.nameRu}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">
                                {language === 'uz' ? item.description : item.descriptionRu}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <span className="font-semibold text-gray-900">
                                  {formatPrice(item.price)} {t('common.uzs')}
                                </span>
                                <button
                                  onClick={() => addToCart(item)}
                                  className="bg-slate-600 text-white px-3 py-1 rounded-lg hover:bg-slate-700 transition-colors text-sm"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Booking & Cart */}
              <div className="space-y-6">
                {/* Pricing */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {formatPrice(venue.pricePerHour)} <span className="text-sm">{t('common.uzs')}</span>
                  </div>
                  <div className="text-sm text-gray-600">{t('venue.per_hour')}</div>
                </div>

                {/* Booking Form */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Buyurtma Berish</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        Sana
                      </label>
                      <input
                        type="date"
                        value={bookingData.date}
                        onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <Clock className="w-4 h-4 inline mr-1" />
                        Vaqt
                      </label>
                      <input
                        type="time"
                        value={bookingData.time}
                        onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Davomiyligi (soat)
                      </label>
                      <select
                        value={bookingData.duration}
                        onChange={(e) => setBookingData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                      >
                        {[2, 3, 4, 5, 6, 8, 10, 12].map(hours => (
                          <option key={hours} value={hours}>{hours} soat</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <Users className="w-4 h-4 inline mr-1" />
                        Mehmonlar soni
                      </label>
                      <input
                        type="number"
                        value={bookingData.guests}
                        onChange={(e) => setBookingData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        min="10"
                        max={venue.capacity}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-4 border border-slate-200">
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
                      className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Telegram</span>
                    </button>
                  </div>
                </div>

                {/* Cart */}
                {cart.length > 0 && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <ShoppingCart className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">{t('food.cart')}</h4>
                    </div>
                    
                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">
                              {language === 'uz' ? item.name : item.nameRu}
                            </div>
                            <div className="text-xs text-gray-600">
                              {formatPrice(item.price)} {t('common.uzs')}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => addToCart(item)}
                              className="w-6 h-6 bg-slate-600 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      <div className="border-t border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between items-center font-semibold">
                          <span>Taom jami:</span>
                          <span>{formatPrice(getCartTotal())} {t('common.uzs')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Total Cost */}
                <div className="bg-gradient-to-r from-slate-100 to-gray-100 rounded-xl p-4 border border-slate-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Jami Hisob</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Zal ({bookingData.duration} soat):</span>
                      <span>{formatPrice(venue.pricePerHour * bookingData.duration)} {t('common.uzs')}</span>
                    </div>
                    {cart.length > 0 && (
                      <div className="flex justify-between">
                        <span>Taomlar:</span>
                        <span>{formatPrice(getCartTotal())} {t('common.uzs')}</span>
                      </div>
                    )}
                    <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-lg">
                      <span>Jami:</span>
                      <span className="text-slate-700">{formatPrice(getTotalBookingCost())} {t('common.uzs')}</span>
                    </div>
                  </div>
                </div>

                {/* Book Now Button */}
                <button 
                  onClick={handleBookNow}
                  disabled={!bookingData.date || !bookingData.time}
                  className="w-full bg-gradient-to-r from-slate-600 to-gray-600 text-white py-3 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('venue.book_now')}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}