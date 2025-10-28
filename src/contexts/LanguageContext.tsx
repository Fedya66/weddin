import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'uz' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  uz: {
    // Navigation
    'nav.home': 'Bosh sahifa',
    'nav.venues': 'Zal lari',
    'nav.bookings': 'Buyurtmalar',
    'nav.favorites': 'Sevimlilar',
    'nav.login': 'Kirish',
    'nav.register': 'Ro\'yxatdan o\'tish',
    'nav.profile': 'Profil',
    'nav.logout': 'Chiqish',
    
    // Hero Section
    'hero.title': 'Mukammal To\'y Marosim Zallaringiz',
    'hero.subtitle': 'O\'zbekistonning eng go\'zal to\'y zallari va professional xizmatlar',
    'hero.cta': 'Zal Topish',
    
    // Search
    'search.city': 'Shahar',
    'search.date': 'Sana',
    'search.time': 'Vaqt',
    'search.button': 'Qidirish',
    'search.guests': 'Mehmonlar soni',
    
    // Venue Cards
    'venue.capacity': 'Sig\'imi',
    'venue.rating': 'Reyting',
    'venue.from': 'dan',
    'venue.per_hour': '/soat',
    'venue.details': 'Batafsil',
    'venue.book_now': 'Buyurtma Berish',
    'venue.add_to_favorites': 'Sevimlilarga Qo\'shish',
    
    // Food Ordering
    'food.appetizers': 'Salat va Zakuskalar',
    'food.mains': 'Asosiy Taomlar',
    'food.desserts': 'Shirinliklar',
    'food.beverages': 'Ichimliklar',
    'food.add_to_cart': 'Savatga Qo\'shish',
    'food.cart': 'Savat',
    'food.total': 'Jami',
    
    // Booking
    'booking.title': 'Buyurtma Berish',
    'booking.venue': 'Zal',
    'booking.date': 'Sana',
    'booking.time': 'Vaqt',
    'booking.duration': 'Davomiyligi',
    'booking.guests': 'Mehmonlar',
    'booking.contact': 'Aloqa',
    'booking.confirm': 'Tasdiqlash',
    
    // Auth
    'auth.buyer': 'Mijoz',
    'auth.seller': 'Zal Egasi',
    'auth.choose_role': 'Rolni Tanlang',
    'auth.email': 'Email',
    'auth.password': 'Parol',
    'auth.name': 'Ism',
    'auth.phone': 'Telefon',
    
    // Cities
    'city.tashkent': 'Toshkent',
    'city.samarkand': 'Samarqand',
    'city.bukhara': 'Buxoro',
    'city.andijan': 'Andijon',
    'city.namangan': 'Namangan',
    'city.fergana': 'Farg\'ona',
    'city.nukus': 'Nukus',
    'city.urgench': 'Urganch',
    'city.karshi': 'Qarshi',
    'city.termez': 'Termiz',
    
    // Cafes
    'cafes.title': 'Romantik Qahvaxonalar',
    'cafes.subtitle': 'Sevimli insoningiz bilan birga o\'tkazish uchun eng go\'zal va romantik qahvaxonalar',
    'cafes.book_table': 'Stol Band Qilish',
    'cafes.atmosphere': 'Atmosfera',
    'cafes.amenities': 'Imkoniyatlar',
    'cafes.cuisine': 'Oshxona',
    'cafes.working_hours': 'Ish Vaqti',
    'cafes.price_range': 'Narx Oralig\'i',
    
    // Common
    'common.uzs': 'so\'m',
    'common.close': 'Yopish',
    'common.save': 'Saqlash',
    'common.cancel': 'Bekor qilish',
    'common.loading': 'Yuklanmoqda...',
    'common.error': 'Xatolik yuz berdi',
  },
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.venues': 'Залы',
    'nav.bookings': 'Бронирования',
    'nav.favorites': 'Избранное',
    'nav.login': 'Войти',
    'nav.register': 'Регистрация',
    'nav.profile': 'Профиль',
    'nav.logout': 'Выйти',
    
    // Hero Section
    'hero.title': 'Идеальные Залы для Свадьбы',
    'hero.subtitle': 'Самые красивые свадебные залы и профессиональные услуги в Узбекистане',
    'hero.cta': 'Найти Залы',
    
    // Search
    'search.city': 'Город',
    'search.date': 'Дата',
    'search.time': 'Время',
    'search.button': 'Поиск',
    'search.guests': 'Количество гостей',
    
    // Venue Cards
    'venue.capacity': 'Вместимость',
    'venue.rating': 'Рейтинг',
    'venue.from': 'от',
    'venue.per_hour': '/час',
    'venue.details': 'Подробнее',
    'venue.book_now': 'Забронировать',
    'venue.add_to_favorites': 'В избранное',
    
    // Food Ordering
    'food.appetizers': 'Салаты и Закуски',
    'food.mains': 'Основные Блюда',
    'food.desserts': 'Десерты',
    'food.beverages': 'Напитки',
    'food.add_to_cart': 'В корзину',
    'food.cart': 'Корзина',
    'food.total': 'Итого',
    
    // Booking
    'booking.title': 'Бронирование',
    'booking.venue': 'Зал',
    'booking.date': 'Дата',
    'booking.time': 'Время',
    'booking.duration': 'Продолжительность',
    'booking.guests': 'Гости',
    'booking.contact': 'Контакты',
    'booking.confirm': 'Подтвердить',
    
    // Auth
    'auth.buyer': 'Клиент',
    'auth.seller': 'Владелец зала',
    'auth.choose_role': 'Выберите роль',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя',
    'auth.phone': 'Телефон',
    
    // Cities
    'city.tashkent': 'Ташкент',
    'city.samarkand': 'Самарканд',
    'city.bukhara': 'Бухара',
    'city.andijan': 'Андижан',
    'city.namangan': 'Наманган',
    'city.fergana': 'Фергана',
    'city.nukus': 'Нукус',
    'city.urgench': 'Ургенч',
    'city.karshi': 'Карши',
    'city.termez': 'Термез',
    
    // Cafes
    'cafes.title': 'Романтические Кафе',
    'cafes.subtitle': 'Самые красивые и романтичные кафе для времяпрепровождения с любимым человеком',
    'cafes.book_table': 'Забронировать Столик',
    'cafes.atmosphere': 'Атмосфера',
    'cafes.amenities': 'Удобства',
    'cafes.cuisine': 'Кухня',
    'cafes.working_hours': 'Время Работы',
    'cafes.price_range': 'Ценовой Диапазон',
    
    // Common
    'common.uzs': 'сум',
    'common.close': 'Закрыть',
    'common.save': 'Сохранить',
    'common.cancel': 'Отмена',
    'common.loading': 'Загрузка...',
    'common.error': 'Произошла ошибка',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'uz';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['uz']] || key;
  };

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}