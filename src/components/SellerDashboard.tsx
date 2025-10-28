import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CreditCard as Edit3, Eye, Trash2, Upload, MapPin, Phone, Mail, Instagram, MessageCircle, Calendar, Users, TrendingUp, DollarSign, Star, Settings, BarChart3, FileText, Camera, Save } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { venues } from '../data/venues';
import AddVenueModal from './AddVenueModal';
import { useNavigate } from 'react-router-dom';

export default function SellerDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isAddVenueOpen, setIsAddVenueOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'venues' | 'bookings' | 'analytics'>('venues');
  const [editingVenue, setEditingVenue] = useState<string | null>(null);
  const [venueData, setVenueData] = useState(venues.slice(0, 2));

  const sellerVenues = venueData;

  const stats = {
    totalVenues: sellerVenues.length,
    totalBookings: 24,
    monthlyRevenue: 45000000,
    averageRating: 4.7,
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const handleAddVenue = () => {
    console.log('Opening add venue modal');
    setIsAddVenueOpen(true);
  };

  const handleEditVenue = (venueId: string) => {
    console.log(`Editing venue: ${venueId}`);
    setEditingVenue(venueId);
  };

  const handleViewVenue = (venueId: string) => {
    console.log(`Viewing venue: ${venueId}`);
    const venue = sellerVenues.find(v => v.id === venueId);
    if (venue) {
      console.log('Venue details:', venue);
    }
  };

  const handleDeleteVenue = (venueId: string) => {
    console.log(`Deleting venue: ${venueId}`);
    const venue = sellerVenues.find(v => v.id === venueId);
    if (venue && confirm(`${venue.name} zalini o'chirishni tasdiqlaysizmi?`)) {
      setVenueData(prev => prev.filter(v => v.id !== venueId));
      console.log(`Venue ${venue.name} deleted successfully`);
    }
  };

  const handleUploadPhotos = (venueId: string) => {
    console.log(`Uploading photos for venue: ${venueId}`);
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/*';
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        console.log(`Selected ${files.length} photos for upload`);
      }
    };
    input.click();
  };

  const handleViewBookings = () => {
    console.log('Viewing all bookings');
    setActiveTab('bookings');
  };

  const handleViewAnalytics = () => {
    console.log('Viewing analytics');
    setActiveTab('analytics');
  };

  const handleBookingAction = (bookingId: string, action: 'confirm' | 'cancel' | 'contact') => {
    console.log(`Booking ${bookingId} action: ${action}`);
    switch (action) {
      case 'confirm':
        console.log('Booking confirmed');
        break;
      case 'cancel':
        if (confirm('Buyurtmani bekor qilishni tasdiqlaysizmi?')) {
          console.log('Booking cancelled');
        }
        break;
      case 'contact':
        console.log('Contacting customer');
        break;
    }
  };

  const handleExportData = () => {
    console.log('Exporting data');
    const data = {
      venues: sellerVenues.length,
      bookings: stats.totalBookings,
      revenue: stats.monthlyRevenue,
      exportDate: new Date().toISOString()
    };
    console.log('Export data:', data);
  };

  const handleSettings = () => {
    console.log('Opening settings');
  };

  const handleProfileEdit = () => {
    console.log('Editing profile');
  };

  // const handleNotifications = () => {
  //   console.log('Opening notifications');
  // };

  const handleHelp = () => {
    navigate('/help');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sotuvchi Paneli
          </h1>
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Zallaringizni boshqaring va buyurtmalarni kuzating
            </p>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSettings}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="Sozlamalar"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleHelp}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="Yordam"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddVenue}
              className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Yangi Zal</span>
            </button>
            <button
              onClick={handleViewBookings}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Buyurtmalar</span>
            </button>
            <button
              onClick={handleViewAnalytics}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Statistika</span>
            </button>
            <button
              onClick={handleExportData}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Ma'lumot Eksport</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setActiveTab('venues')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl font-bold text-gray-900">{stats.totalVenues}</div>
              {/* <Building className="w-8 h-8 text-slate-600" /> */}
            </div>
            <div className="text-sm text-gray-600">Zallar</div>
          </motion.button>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => setActiveTab('bookings')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl font-bold text-gray-900">{stats.totalBookings}</div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-sm text-gray-600">Buyurtmalar</div>
          </motion.button>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => setActiveTab('analytics')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl font-bold text-gray-900">
                {formatPrice(stats.monthlyRevenue)}
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-sm text-gray-600">Oylik Daromad</div>
          </motion.button>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => console.log('Rating details clicked')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl font-bold text-gray-900">{stats.averageRating}</div>
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-sm text-gray-600">O'rtacha Reyting</div>
          </motion.button>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'venues', label: 'Mening Zallarim', icon: MapPin },
                { id: 'bookings', label: 'Buyurtmalar', icon: Calendar },
                { id: 'analytics', label: 'Statistika', icon: TrendingUp },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === id
                      ? 'border-slate-600 text-slate-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'venues' && (
          <div>
            {/* Venues Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sellerVenues.map((venue, index) => (
                <motion.div
                  key={venue.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48">
                    <img
                      src={venue.images[0]}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 flex space-x-2">
                      <button 
                        onClick={() => handleUploadPhotos(venue.id)}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        title="Rasm yuklash"
                      >
                        <Camera className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleEditVenue(venue.id)}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        title="Tahrirlash"
                      >
                        <Edit3 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleViewVenue(venue.id)}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        title="Ko'rish"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {venue.name}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{venue.address}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-gray-900">
                        {formatPrice(venue.pricePerHour)} so'm
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEditVenue(venue.id)}
                          className="text-slate-600 hover:text-slate-700 transition-colors"
                          title="Tahrirlash"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewVenue(venue.id)}
                          className="text-blue-600 hover:text-blue-700 transition-colors"
                          title="Ko'rish"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteVenue(venue.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi Buyurtmalar</h3>
            <div className="space-y-4">
              {[
                { id: 1, name: 'Ahmadjon Karimov', venue: 'Bakhtiyor Saroyi', date: '15 Dekabr, 2024', amount: 2500000, status: 'confirmed' },
                { id: 2, name: 'Dilnoza Rahimova', venue: 'Crystal Hall', date: '22 Dekabr, 2024', amount: 3500000, status: 'pending' },
                { id: 3, name: 'Bobur Toshmatov', venue: 'Registon Palace', date: '5 Yanvar, 2025', amount: 2000000, status: 'confirmed' }
              ].map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{booking.name}</div>
                    <div className="text-sm text-gray-600">{booking.venue} • {booking.date}</div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{formatPrice(booking.amount)} so'm</div>
                      <div className={`text-sm ${booking.status === 'confirmed' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {booking.status === 'confirmed' ? 'Tasdiqlangan' : 'Kutilmoqda'}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => handleBookingAction(booking.id.toString(), 'confirm')}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Tasdiqlash
                        </button>
                      )}
                      <button
                        onClick={() => handleBookingAction(booking.id.toString(), 'contact')}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                      >
                        Bog'lanish
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Statistika</h3>
              <button
                onClick={handleExportData}
                className="bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors flex items-center space-x-2"
              >
                <FileText className="w-4 h-4" />
                <span>Eksport</span>
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Oylik Statistika</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Yangi buyurtmalar:</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tasdiqlangan:</span>
                    <span className="font-medium text-green-600">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kutilmoqda:</span>
                    <span className="font-medium text-yellow-600">4</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Daromad Tahlili</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bu oy:</span>
                    <span className="font-medium">{formatPrice(stats.monthlyRevenue)} so'm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">O'tgan oy:</span>
                    <span className="font-medium">{formatPrice(38000000)} so'm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">O'sish:</span>
                    <span className="font-medium text-green-600">+18.4%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AddVenueModal
        isOpen={isAddVenueOpen}
        onClose={() => setIsAddVenueOpen(false)}
      />
    </div>
  );
}