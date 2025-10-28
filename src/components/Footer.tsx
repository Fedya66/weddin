import React, { useState } from 'react';
import { Heart, Phone, Mail, MessageCircle, MapPin, Clock, Shield, Send, ExternalLink, Star, Award, Users, Building, Coffee } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const [reportForm, setReportForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [showReportForm, setShowReportForm] = useState(false);
  const [newsletter, setNewsletter] = useState('');

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Report submitted:', reportForm);
    setReportForm({ name: '', email: '', message: '' });
    setShowReportForm(false);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', newsletter);
    setNewsletter('');
  };

  const handleSupportContact = (type: string) => {
    switch (type) {
      case 'phone':
        console.log('Calling support');
        window.open('tel:+998711234567', '_self');
        break;
      case 'email':
        console.log('Emailing support');
        window.open('mailto:support@wedding-uz.uz?subject=Yordam so\'rovi&body=Assalomu alaykum, yordam kerak...', '_self');
        break;
      case 'telegram':
        console.log('Opening Telegram support');
        window.open('https://t.me/@mfnys', '_blank');
        break;
    }
  };

  const handleQuickLink = (link: string) => {
    console.log(`Quick link clicked: ${link}`);
    switch (link) {
      case 'venues':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'help':
        window.location.href = '/help';
        break;
      default:
        console.log(`${link} page not implemented yet`);
    }
  };

  const handleSocialLink = (platform: string) => {
    console.log(`Social link clicked: ${platform}`);
    const urls = {
      instagram: 'https://instagram.com/weddinguz',
      telegram: 'https://t.me/@mfnys',
      facebook: 'https://facebook.com/weddinguz',
      youtube: 'https://youtube.com/@weddinguz'
    };
    
    const url = urls[platform as keyof typeof urls];
    if (url) {
      window.open(url, '_blank');
    }
  };

  const handleDeveloperContact = () => {
    setShowReportForm(!showReportForm);
    console.log('Developer contact form toggled');
  };

  const handlePartnerClick = () => {
    console.log('Partnership program clicked');
  };

  const handleCareersClick = () => {
    console.log('Careers page clicked');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-slate-400 to-gray-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Wedding Venues</h3>
                <p className="text-sm text-gray-400">Uzbekistan</p>
              </div>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed">
              O'zbekistondagi eng yaxshi to'y zallari va professional xizmatlar. 
              Mukammal to'y marosimlari uchun ishonchli hamkor.
            </p>
            
            {/* Newsletter Subscription */}
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Yangiliklar obunasi</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <input
                  type="email"
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                  placeholder="Email manzilingiz"
                  className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-l-lg border border-gray-700 focus:border-slate-500 focus:outline-none text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-slate-600 hover:bg-slate-700 px-3 py-2 rounded-r-lg transition-colors"
                  title="Obuna bo'lish"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button 
                onClick={() => alert('📊 Statistika:\n\n👥 50,000+ foydalanuvchi\n🏛️ 500+ zal\n🎉 25,000+ to\'y\n⭐ 4.8/5 reyting')}
                className="text-center hover:bg-gray-800 p-2 rounded-lg transition-colors"
              >
                <div className="text-lg font-bold text-slate-400">50K+</div>
                <div className="text-xs text-gray-500">Foydalanuvchi</div>
              </button>
              <button 
                onClick={() => alert('🏆 Yutuqlar:\n\n🥇 Yilning eng yaxshi platformasi\n⭐ 4.8/5 mijozlar reytingi\n📈 #1 to\'y xizmatlari\n🎯 98% mijozlar mamnunligi')}
                className="text-center hover:bg-gray-800 p-2 rounded-lg transition-colors"
              >
                <div className="text-lg font-bold text-slate-400">4.8</div>
                <div className="text-xs text-gray-500">Reyting</div>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tezkor Havolalar</h4>
            <ul className="space-y-2">
              {[
                { key: 'venues', label: 'Zallar', icon: Building },
                { key: 'cafes', label: 'Qahvaxonalar', icon: Coffee },
                { key: 'pricing', label: 'Narxlar', icon: Star },
                { key: 'services', label: 'Xizmatlar', icon: Award },
                { key: 'about', label: 'Biz Haqimizda', icon: Users },
              ].map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <button 
                    onClick={() => handleQuickLink(key)}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>{label}</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Business Links */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2 text-gray-300">Biznes</h5>
              <ul className="space-y-1">
                <li>
                  <button 
                    onClick={handlePartnerClick}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    Hamkorlik
                  </button>
                </li>
                <li>
                  <button 
                    onClick={handleCareersClick}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    Karyera
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Texnik Yordam</h4>
            <div className="space-y-3">
              <button 
                onClick={() => handleSupportContact('phone')}
                className="flex items-center space-x-3 cursor-pointer hover:bg-gray-800 p-2 rounded-lg transition-colors w-full text-left"
                title="Qo'ng'iroq qilish"
              >
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">24/7 Qo'llab-quvvatlash</div>
                  <div className="text-xs text-gray-400">+998 71 123 45 67</div>
                </div>
              </button>
              
              <button 
                onClick={() => handleSupportContact('email')}
                className="flex items-center space-x-3 cursor-pointer hover:bg-gray-800 p-2 rounded-lg transition-colors w-full text-left"
                title="Email yuborish"
              >
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">Email Yordam</div>
                  <div className="text-xs text-gray-400">support@wedding-uz.uz</div>
                </div>
              </button>
              
              <button 
                onClick={() => handleSupportContact('telegram')}
                className="flex items-center space-x-3 cursor-pointer hover:bg-gray-800 p-2 rounded-lg transition-colors w-full text-left"
                title="Telegram orqali bog'lanish"
              >
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">Telegram Yordam</div>
                  <div className="text-xs text-gray-400">@mfnys</div>
                </div>
              </button>
            </div>

            {/* Working Hours */}
            <div className="mt-4 p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium">Ish vaqti</span>
              </div>
              <div className="text-xs text-gray-400">
                <div>Dushanba - Juma: 9:00 - 18:00</div>
                <div>Shanba - Yakshanba: 10:00 - 16:00</div>
                <div className="text-green-400 mt-1">📞 Qo'ng'iroq: 24/7</div>
              </div>
            </div>
          </div>

          {/* Contact Developers */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Ishlab Chiquvchilar</h4>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Muammolar yoki takliflar bo'yicha biz bilan bog'laning
              </p>
              
              <div className="space-y-2">
                <button 
                  onClick={() => alert('🛡️ Muammo haqida xabar berish:\n\n🐛 Texnik xatoliklar\n💡 Taklif va fikrlar\n🔒 Xavfsizlik muammolari\n📱 Mobil ilovada muammolar\n\n📧 Barcha xabarlar ko\'rib chiqiladi!')}
                  className="w-full bg-gray-800 hover:bg-gray-700 transition-colors px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
                  title="Muammo haqida xabar berish"
                >
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>Muammo Haqida Xabar Berish</span>
                </button>
                
                <button 
                  onClick={handleDeveloperContact}
                  className="w-full bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700 transition-colors px-4 py-2 rounded-lg text-sm"
                  title="Ishlab chiquvchilar bilan bog'lanish"
                >
                  Ishlab Chiquvchilar Bilan Bog'lanish
                </button>
              </div>

              {/* Social Media */}
              {/* <div>
                <h5 className="text-sm font-semibold mb-2 text-gray-300">Ijtimoiy tarmoqlar</h5>
                <div className="flex space-x-2">
                  {[
                    { platform: 'instagram', icon: '📷', color: 'hover:bg-pink-600' },
                    { platform: 'telegram', icon: '✈️', color: 'hover:bg-blue-600' },
                    { platform: 'facebook', icon: '📘', color: 'hover:bg-blue-700' },
                    { platform: 'youtube', icon: '📺', color: 'hover:bg-red-600' },
                  ].map(({ platform, icon, color }) => (
                    <button
                      key={platform}
                      onClick={() => handleSocialLink(platform)}
                      className={`w-8 h-8 bg-gray-800 ${color} rounded-lg flex items-center justify-center transition-colors text-sm`}
                      title={`${platform} sahifamiz`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Developer Contact Form */}
        {showReportForm && (
          <div className="mt-8 bg-gray-800 rounded-xl p-6">
            <h5 className="text-lg font-semibold mb-4">Ishlab Chiquvchilar Bilan Bog'lanish</h5>
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  value={reportForm.name}
                  onChange={(e) => setReportForm(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-slate-500 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email manzilingiz"
                  value={reportForm.email}
                  onChange={(e) => setReportForm(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-slate-500 focus:outline-none"
                  required
                />
              </div>
              <textarea
                placeholder="Xabaringiz yoki taklifingiz..."
                value={reportForm.message}
                onChange={(e) => setReportForm(prev => ({ ...prev, message: e.target.value }))}
                rows={4}
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-slate-500 focus:outline-none"
                required
              />
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Yuborish</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReportForm(false)}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2025 WeddingUZ Platform. Barcha huquqlar himoyalangan.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <button 
                onClick={() => handleQuickLink('privacy')}
                className="hover:text-white transition-colors"
              >
                Maxfiylik Siyosati
              </button>
              <button 
                onClick={() => handleQuickLink('terms')}
                className="hover:text-white transition-colors"
              >
                Foydalanish Shartlari
              </button>
              <button 
                onClick={() => handleQuickLink('help')}
                className="hover:text-white transition-colors"
              >
                Yordam
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}