import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Phone, Mail, MessageCircle, Clock, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'payment' | 'venue' | 'general';
}

const faqs: FAQ[] = [
  {
    id: '1',
    question: 'Qanday qilib zal band qilaman?',
    answer: 'Zal band qilish uchun: 1) Kerakli zalni tanlang, 2) "Batafsil" tugmasini bosing, 3) Sana va vaqtni kiriting, 4) "Buyurtma Berish" tugmasini bosing.',
    category: 'booking'
  },
  {
    id: '2',
    question: 'To\'lovni qanday amalga oshiraman?',
    answer: 'To\'lov turli usullarda amalga oshiriladi: naqd pul, bank kartasi, bank o\'tkazmasi. Zal egasi bilan bog\'lanib to\'lov usulini kelishib oling.',
    category: 'payment'
  },
  {
    id: '3',
    question: 'Buyurtmani bekor qila olamanmi?',
    answer: 'Ha, buyurtmani bekor qilish mumkin. Bekor qilish shartlari zal egasi bilan kelishiladi. Odatda 7-14 kun oldin bekor qilish mumkin.',
    category: 'booking'
  },
  {
    id: '4',
    question: 'Zal narxi nimalarni o\'z ichiga oladi?',
    answer: 'Zal narxi odatda faqat zal ijarasini o\'z ichiga oladi. Taom, ichimlik, bezak va boshqa xizmatlar alohida to\'lanadi.',
    category: 'venue'
  },
  {
    id: '5',
    question: 'Qanday qilib zal egasi bo\'laman?',
    answer: 'Zal egasi bo\'lish uchun ro\'yxatdan o\'tishda "Zal Egasi" rolini tanlang. Keyin zallaringizni qo\'shib, ma\'lumotlarni to\'ldiring.',
    category: 'general'
  }
];

export default function HelpPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const categories = [
    { id: 'all', label: 'Hammasi' },
    { id: 'booking', label: 'Buyurtma' },
    { id: 'payment', label: 'To\'lov' },
    { id: 'venue', label: 'Zallar' },
    { id: 'general', label: 'Umumiy' }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, send to API
    console.log('Contact form submitted:', contactForm);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const callSupport = () => {
    window.open('tel:+998711234567', '_self');
  };

  const emailSupport = () => {
    window.open('mailto:support@wedding-uz.uz', '_self');
  };

  const telegramSupport = () => {
    window.open('https://t.me/weddinguz_support', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <HelpCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Yordam Markazi
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Savollaringizga javob toping yoki biz bilan bog'laning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Tez-tez So'raladigan Savollar
              </h2>

              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Savollarni qidiring..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                />
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-slate-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              {/* FAQ List */}
              <div className="space-y-4">
                {filteredFAQs.map(faq => (
                  <div key={faq.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full px-4 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-900">{faq.question}</span>
                      {expandedFAQ === faq.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="px-4 pb-4 text-gray-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {filteredFAQs.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">Hech qanday savol topilmadi</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Contact Section */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Tezkor Aloqa
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={callSupport}
                  className="w-full flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Phone className="w-5 h-5 text-green-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Qo'ng'iroq</div>
                    <div className="text-sm text-gray-600">+998 71 123 45 67</div>
                  </div>
                </button>

                <button
                  onClick={emailSupport}
                  className="w-full flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Email</div>
                    <div className="text-sm text-gray-600">support@wedding-uz.uz</div>
                  </div>
                </button>

                <button
                  onClick={telegramSupport}
                  className="w-full flex items-center space-x-3 p-3 bg-sky-50 rounded-lg hover:bg-sky-100 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-sky-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Telegram</div>
                    <div className="text-sm text-gray-600">@weddinguz_support</div>
                  </div>
                </button>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Ish vaqti: 24/7</span>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Xabar Yuborish
              </h3>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  value={contactForm.name}
                  onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
                
                <input
                  type="email"
                  placeholder="Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
                
                <input
                  type="text"
                  placeholder="Mavzu"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
                
                <textarea
                  placeholder="Xabaringiz"
                  value={contactForm.message}
                  onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-slate-600 to-gray-600 text-white py-2 rounded-lg hover:from-slate-700 hover:to-gray-700 transition-colors"
                >
                  Yuborish
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}