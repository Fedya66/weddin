import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Upload, MapPin, Phone, Mail, Instagram, MessageCircle, Plus, Minus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface AddVenueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface VenueFormData {
  name: string;
  nameRu: string;
  city: string;
  address: string;
  addressRu: string;
  capacity: number;
  pricePerHour: number;
  description: string;
  descriptionRu: string;
  amenities: string[];
  amenitiesRu: string[];
  images: string[];
  contacts: {
    phone: string;
    email: string;
    instagram: string;
    telegram: string;
  };
}

const steps = [
  { id: 'basic', title: 'Asosiy Ma\'lumotlar', icon: '📝' },
  { id: 'media', title: 'Rasmlar', icon: '📸' },
  { id: 'details', title: 'Tafsilotlar', icon: '⚙️' },
  { id: 'contacts', title: 'Aloqa', icon: '📞' },
  { id: 'menu', title: 'Menyu', icon: '🍽️' },
  { id: 'preview', title: 'Ko\'rib Chiqish', icon: '👁️' },
];

const cities = ['tashkent', 'samarkand', 'bukhara', 'andijan', 'namangan', 'fergana'];

export default function AddVenueModal({ isOpen, onClose }: AddVenueModalProps) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<VenueFormData>({
    name: '',
    nameRu: '',
    city: '',
    address: '',
    addressRu: '',
    capacity: 100,
    pricePerHour: 1000000,
    description: '',
    descriptionRu: '',
    amenities: [],
    amenitiesRu: [],
    images: [],
    contacts: {
      phone: '',
      email: '',
      instagram: '',
      telegram: '',
    },
  });

  const [newAmenity, setNewAmenity] = useState('');
  const [newAmenityRu, setNewAmenityRu] = useState('');

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addAmenity = () => {
    if (newAmenity.trim() && newAmenityRu.trim()) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, newAmenity.trim()],
        amenitiesRu: [...prev.amenitiesRu, newAmenityRu.trim()],
      }));
      setNewAmenity('');
      setNewAmenityRu('');
    }
  };

  const removeAmenity = (index: number) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index),
      amenitiesRu: prev.amenitiesRu.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = () => {
    // In real app, submit to API
    console.log('Venue data:', formData);
    onClose();
  };

  if (!isOpen) return null;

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
            className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Yangi Zal Qo'shish</h2>
                <p className="text-gray-600 mt-1">
                  {steps[currentStep].icon} {steps[currentStep].title}
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-4 bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                {steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-center space-x-2 ${
                      index <= currentStep ? 'text-slate-700' : 'text-gray-400'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        index <= currentStep
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium hidden sm:block">{step.title}</span>
                  </div>
                ))}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-slate-600 to-gray-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Step 1: Basic Info */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Zal nomi (O'zbekcha)
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="Masalan: Bakhtiyor Saroyi"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Zal nomi (Ruscha)
                      </label>
                      <input
                        type="text"
                        value={formData.nameRu}
                        onChange={(e) => setFormData(prev => ({ ...prev, nameRu: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="Например: Дворец Бахтияр"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shahar
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    >
                      <option value="">Shaharni tanlang</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{t(`city.${city}`)}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Manzil (O'zbekcha)
                      </label>
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="To'liq manzil"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Manzil (Ruscha)
                      </label>
                      <input
                        type="text"
                        value={formData.addressRu}
                        onChange={(e) => setFormData(prev => ({ ...prev, addressRu: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="Полный адрес"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tavsif (O'zbekcha)
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="Zal haqida batafsil ma'lumot..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tavsif (Ruscha)
                      </label>
                      <textarea
                        value={formData.descriptionRu}
                        onChange={(e) => setFormData(prev => ({ ...prev, descriptionRu: e.target.value }))}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="Подробная информация о зале..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Media */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 hover:border-slate-400 transition-colors">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Zal rasmlarini yuklang
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Kamida 5 ta yuqori sifatli rasm yuklang
                      </p>
                      <button className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-6 py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors">
                        Rasmlarni Tanlash
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <p className="mb-2">Tavsiyalar:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Rasmlar 1920x1080 yoki undan yuqori o'lchamda bo'lishi kerak</li>
                      <li>JPG, PNG formatlarida yuklang</li>
                      <li>Zalning turli burchaklaridan suratga oling</li>
                      <li>Yaxshi yoritilgan rasmlarni tanlang</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Step 3: Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sig'imi (kishi)
                      </label>
                      <input
                        type="number"
                        value={formData.capacity}
                        onChange={(e) => setFormData(prev => ({ ...prev, capacity: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        min="50"
                        max="2000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Soatlik narx (so'm)
                      </label>
                      <input
                        type="number"
                        value={formData.pricePerHour}
                        onChange={(e) => setFormData(prev => ({ ...prev, pricePerHour: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        min="500000"
                        step="100000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Imkoniyatlar
                    </label>
                    <div className="space-y-3">
                      <div className="grid md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={newAmenity}
                          onChange={(e) => setNewAmenity(e.target.value)}
                          placeholder="Imkoniyat (O'zbekcha)"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          value={newAmenityRu}
                          onChange={(e) => setNewAmenityRu(e.target.value)}
                          placeholder="Удобство (Русский)"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        />
                      </div>
                      <button
                        onClick={addAmenity}
                        className="flex items-center space-x-2 text-slate-600 hover:text-slate-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Qo'shish</span>
                      </button>
                    </div>

                    {formData.amenities.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {formData.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
                            <div>
                              <span className="font-medium">{amenity}</span>
                              <span className="text-gray-600 ml-2">/ {formData.amenitiesRu[index]}</span>
                            </div>
                            <button
                              onClick={() => removeAmenity(index)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Contacts */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Telefon raqam
                      </label>
                      <input
                        type="tel"
                        value={formData.contacts.phone}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: { ...prev.contacts, phone: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.contacts.email}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: { ...prev.contacts, email: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="venue@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Instagram className="w-4 h-4 inline mr-2" />
                        Instagram
                      </label>
                      <input
                        type="text"
                        value={formData.contacts.instagram}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: { ...prev.contacts, instagram: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="@venue_name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MessageCircle className="w-4 h-4 inline mr-2" />
                        Telegram
                      </label>
                      <input
                        type="text"
                        value={formData.contacts.telegram}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: { ...prev.contacts, telegram: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        placeholder="@venue_telegram"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Menu */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Menyu Sozlamalari
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Zal qo'shilgandan so'ng menyu bo'limida taomlarni qo'sha olasiz
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <div className="text-gray-600">
                        Menyu kategoriyalari:
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div className="text-center">
                          <div className="text-2xl mb-2">🥗</div>
                          <div className="text-sm">Salatlar</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-2">🍽️</div>
                          <div className="text-sm">Asosiy</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-2">🍰</div>
                          <div className="text-sm">Shirinlik</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-2">🥤</div>
                          <div className="text-sm">Ichimlik</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Preview */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Zal Ma'lumotlari
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="text-sm text-gray-600">Nomi</div>
                        <div className="font-medium">{formData.name}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Shahar</div>
                        <div className="font-medium">{t(`city.${formData.city}`)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Sig'imi</div>
                        <div className="font-medium">{formData.capacity} kishi</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Narx</div>
                        <div className="font-medium">{formData.pricePerHour.toLocaleString()} so'm/soat</div>
                      </div>
                    </div>
                    
                    {formData.amenities.length > 0 && (
                      <div className="mt-4">
                        <div className="text-sm text-gray-600 mb-2">Imkoniyatlar</div>
                        <div className="flex flex-wrap gap-2">
                          {formData.amenities.map((amenity, index) => (
                            <span key={index} className="bg-slate-100 text-slate-700 px-2 py-1 rounded-full text-xs">
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentStep === 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Orqaga</span>
              </button>

              <div className="text-sm text-gray-600">
                {currentStep + 1} / {steps.length}
              </div>

              {currentStep === steps.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-slate-600 to-gray-600 text-white px-6 py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors font-medium"
                >
                  Zalni Qo'shish
                </button>
              ) : (
                <button
                  onClick={nextStep}
                  className="flex items-center space-x-2 bg-gradient-to-r from-slate-600 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
                >
                  <span>Keyingisi</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}