import React from 'react';
import { Phone, Mail, MessageCircle, Instagram, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

interface ContactBadgeProps {
  phone?: string;
  email?: string;
  telegram?: string;
  instagram?: string;
  className?: string;
  showReportButton?: boolean;
}

export default function ContactBadge({ 
  phone, 
  email, 
  telegram, 
  instagram, 
  className = '',
  showReportButton = false 
}: ContactBadgeProps) {
  const handleContactClick = (type: string, value: string) => {
    switch (type) {
      case 'phone':
        window.open(`tel:${value}`, '_self');
        break;
      case 'email':
        window.open(`mailto:${value}`, '_self');
        break;
      case 'telegram':
        window.open(`https://t.me/${value.replace('@', '')}`, '_blank');
        break;
      case 'instagram':
        window.open(`https://instagram.com/${value.replace('@', '')}`, '_blank');
        break;
    }
  };

  const handleReportClick = () => {
    // In real app, this would open a report form
    alert('Noto\'g\'ri ma\'lumot haqida xabar berish formasi ochiladi');
  };

  const contacts = [
    { type: 'phone', value: phone, icon: Phone, color: 'text-green-600', bgColor: 'bg-green-50', label: 'Telefon' },
    { type: 'email', value: email, icon: Mail, color: 'text-blue-600', bgColor: 'bg-blue-50', label: 'Email' },
    { type: 'telegram', value: telegram, icon: MessageCircle, color: 'text-sky-600', bgColor: 'bg-sky-50', label: 'Telegram' },
    { type: 'instagram', value: instagram, icon: Instagram, color: 'text-pink-600', bgColor: 'bg-pink-50', label: 'Instagram' },
  ].filter(contact => contact.value);

  if (contacts.length === 0) return null;

  return (
    <div className={`space-y-2 ${className}`}>
      {contacts.map(({ type, value, icon: Icon, color, bgColor, label }) => (
        <motion.div
          key={type}
          whileHover={{ scale: 1.02 }}
          className={`flex items-center space-x-3 p-3 rounded-lg ${bgColor} border border-opacity-20 hover:shadow-sm transition-all cursor-pointer group`}
          onClick={() => handleContactClick(type, value!)}
        >
          <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center ${color}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900">
              {type === 'phone' && value}
              {type === 'email' && value}
              {type === 'telegram' && `@${value!.replace('@', '')}`}
              {type === 'instagram' && `@${value!.replace('@', '')}`}
            </div>
            <div className="text-xs text-gray-600">{label}</div>
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <div className={`w-2 h-2 rounded-full ${color.replace('text-', 'bg-')}`}></div>
          </div>
        </motion.div>
      ))}
      
      {showReportButton && (
        <button 
          onClick={handleReportClick}
          className="flex items-center space-x-2 text-xs text-gray-500 hover:text-gray-700 transition-colors mt-3"
        >
          <Flag className="w-3 h-3" />
          <span>Noto'g'ri ma'lumot haqida xabar berish</span>
        </button>
      )}
    </div>
  );
}