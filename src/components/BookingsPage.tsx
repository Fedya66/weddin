import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Phone, MessageCircle, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface Booking {
  id: string;
  venueName: string;
  venueAddress: string;
  date: string;
  time: string;
  duration: number;
  guests: number;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  venuePhone: string;
  createdAt: string;
}

export default function BookingsPage() {
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    // Load bookings from localStorage or API
    const savedBookings = localStorage.getItem('userBookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      // Mock bookings data
      const mockBookings: Booking[] = [
        {
          id: '1',
          venueName: 'Bakhtiyor Saroyi',
          venueAddress: 'Yunus Rajabiy ko\'chasi, 15',
          date: '2024-12-15',
          time: '18:00',
          duration: 6,
          guests: 250,
          totalCost: 15000000,
          status: 'confirmed',
          venuePhone: '+998 90 123 45 67',
          createdAt: '2024-12-01'
        },
        {
          id: '2',
          venueName: 'Crystal Hall',
          venueAddress: 'Yunusobod tumani, 67',
          date: '2024-12-22',
          time: '19:00',
          duration: 8,
          guests: 400,
          totalCost: 28000000,
          status: 'pending',
          venuePhone: '+998 95 678 90 12',
          createdAt: '2024-12-05'
        },
        {
          id: '3',
          venueName: 'Registon Palace',
          venueAddress: 'Registon maydoni yaqini, 7',
          date: '2025-01-05',
          time: '17:00',
          duration: 5,
          guests: 180,
          totalCost: 10000000,
          status: 'pending',
          venuePhone: '+998 91 234 56 78',
          createdAt: '2024-12-08'
        }
      ];
      setBookings(mockBookings);
      localStorage.setItem('userBookings', JSON.stringify(mockBookings));
    }
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Tasdiqlangan';
      case 'cancelled':
        return 'Bekor qilingan';
      default:
        return 'Kutilmoqda';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === filter);

  const cancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'cancelled' as const }
        : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('userBookings', JSON.stringify(updatedBookings));
  };

  const callVenue = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Mening Buyurtmalarim
            </h1>
            <p className="text-gray-600 mb-8">
              Buyurtmalaringizni ko'rish uchun tizimga kiring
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
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Calendar className="w-8 h-8 text-slate-600 mr-3" />
            Mening Buyurtmalarim
          </h1>
          <p className="text-gray-600">
            {user?.name}, sizning {bookings.length} ta buyurtmangiz
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'all', label: 'Hammasi', count: bookings.length },
                { id: 'pending', label: 'Kutilmoqda', count: bookings.filter(b => b.status === 'pending').length },
                { id: 'confirmed', label: 'Tasdiqlangan', count: bookings.filter(b => b.status === 'confirmed').length },
                { id: 'cancelled', label: 'Bekor qilingan', count: bookings.filter(b => b.status === 'cancelled').length },
              ].map(({ id, label, count }) => (
                <button
                  key={id}
                  onClick={() => setFilter(id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    filter === id
                      ? 'border-slate-600 text-slate-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {label} ({count})
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Calendar className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              {filter === 'all' ? 'Hali buyurtmalaringiz yo\'q' : `${filter} buyurtmalar yo'q`}
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Yangi buyurtma berish uchun zallarni ko'ring va o'zingizga mos kelganini tanlang.
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-8 py-3 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
            >
              Zallarni Ko'rish
            </button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {booking.venueName}
                      </h3>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        <span>{getStatusText(booking.status)}</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{booking.venueAddress}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{new Date(booking.date).toLocaleDateString('uz-UZ')}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{booking.time} ({booking.duration} soat)</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{booking.guests} kishi</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatPrice(booking.totalCost)} so'm
                      </div>
                      <div className="text-sm text-gray-500">
                        Buyurtma berilgan: {new Date(booking.createdAt).toLocaleDateString('uz-UZ')}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                    <button
                      onClick={() => callVenue(booking.venuePhone)}
                      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Qo'ng'iroq</span>
                    </button>
                    
                    {booking.status === 'pending' && (
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        Bekor qilish
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}