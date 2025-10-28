export interface Cafe {
  id: string;
  name: string;
  nameRu: string;
  city: string;
  district: string;
  districtRu: string;
  address: string;
  addressRu: string;
  priceRange: 'budget' | 'moderate' | 'expensive';
  averagePricePerPerson: number;
  rating: number;
  images: string[];
  description: string;
  descriptionRu: string;
  atmosphere: string[];
  atmosphereRu: string[];
  amenities: string[];
  amenitiesRu: string[];
  cuisine: string[];
  cuisineRu: string[];
  workingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  featured: boolean;
  contacts: {
    phone: string;
    email?: string;
    telegram?: string;
    instagram?: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface CafeBooking {
  id: string;
  cafeId: string;
  guestName: string;
  guestPhone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export const cafes: Cafe[] = [
  {
    id: 'c1',
    name: 'Sevgi Qahvaxonasi',
    nameRu: 'Кафе Любви',
    city: 'tashkent',
    district: 'Yunusobod',
    districtRu: 'Юнусабад',
    address: 'Amir Temur ko\'chasi, 108',
    addressRu: 'ул. Амира Темура, 108',
    priceRange: 'moderate',
    averagePricePerPerson: 150000,
    rating: 4.8,
    images: [
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Romantik muhit va go\'zal interyerga ega bo\'lgan qahvaxona. Juftliklar uchun maxsus burchaklar va shinam o\'rindiqlar mavjud.',
    descriptionRu: 'Кафе с романтической атмосферой и красивым интерьером. Есть специальные уголки и удобные места для пар.',
    atmosphere: ['Romantik', 'Shinam', 'Tinch'],
    atmosphereRu: ['Романтичная', 'Уютная', 'Тихая'],
    amenities: ['Ochiq maydon', 'Wi-Fi', 'Musiqa', 'Maxsus burchaklar'],
    amenitiesRu: ['Открытая терrace', 'Wi-Fi', 'Музыка', 'Приватные места'],
    cuisine: ['Yevropa', 'O\'zbek', 'Italyan'],
    cuisineRu: ['Европейская', 'Узбекская', 'Итальянская'],
    workingHours: {
      monday: '09:00 - 23:00',
      tuesday: '09:00 - 23:00',
      wednesday: '09:00 - 23:00',
      thursday: '09:00 - 23:00',
      friday: '09:00 - 24:00',
      saturday: '09:00 - 24:00',
      sunday: '10:00 - 23:00'
    },
    featured: true,
    contacts: {
      phone: '+998 90 123 45 67',
      email: 'sevgi@cafe.uz',
      telegram: 'sevgi_cafe',
      instagram: 'sevgi_qahvaxonasi'
    },
    coordinates: {
      lat: 41.2995,
      lng: 69.2401
    }
  },
  {
    id: 'c2',
    name: 'Rooftop Garden',
    nameRu: 'Сад на Крыше',
    city: 'tashkent',
    district: 'Mirzo Ulug\'bek',
    districtRu: 'Мирзо-Улугбекский',
    address: 'Buyuk Ipak Yo\'li, 45',
    addressRu: 'Великий Шелковый путь, 45',
    priceRange: 'expensive',
    averagePricePerPerson: 250000,
    rating: 4.9,
    images: [
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Shahar manzarasi bilan ajoyib tom ustidagi qahvaxona. Kechqurun romantik yoritish va jonli musiqa.',
    descriptionRu: 'Потрясающее кафе на крыше с видом на город. Романтическое освещение и живая музыка по вечерам.',
    atmosphere: ['Zamonaviy', 'Hashamatli', 'Romantik'],
    atmosphereRu: ['Современная', 'Роскошная', 'Романтичная'],
    amenities: ['Shahar manzarasi', 'Jonli musiqa', 'Ochiq maydon', 'Bar'],
    amenitiesRu: ['Вид на город', 'Живая музыка', 'Открытая терраса', 'Бар'],
    cuisine: ['Yevropa', 'Osiyo', 'Fusion'],
    cuisineRu: ['Европейская', 'Азиатская', 'Фьюжн'],
    workingHours: {
      monday: '12:00 - 24:00',
      tuesday: '12:00 - 24:00',
      wednesday: '12:00 - 24:00',
      thursday: '12:00 - 24:00',
      friday: '12:00 - 02:00',
      saturday: '12:00 - 02:00',
      sunday: '12:00 - 24:00'
    },
    featured: true,
    contacts: {
      phone: '+998 91 234 56 78',
      email: 'rooftop@garden.uz',
      telegram: 'rooftop_garden',
      instagram: 'rooftop_garden_tashkent'
    },
    coordinates: {
      lat: 41.3111,
      lng: 69.2797
    }
  },
  {
    id: 'c3',
    name: 'Registon Terrace',
    nameRu: 'Терраса Регистан',
    city: 'samarkand',
    district: 'Registon',
    districtRu: 'Регистан',
    address: 'Registon maydoni, 12',
    addressRu: 'площадь Регистан, 12',
    priceRange: 'expensive',
    averagePricePerPerson: 200000,
    rating: 4.7,
    images: [
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Registon madrasalari manzarasi bilan noyob qahvaxona. Tarixiy muhit va milliy me\'morchilik.',
    descriptionRu: 'Уникальное кафе с видом на медресе Регистана. Историческая атмосфера и национальная архитектура.',
    atmosphere: ['Tarixiy', 'Milliy', 'Romantik'],
    atmosphereRu: ['Историческая', 'Национальная', 'Романтичная'],
    amenities: ['Tarixiy manzara', 'Milliy dizayn', 'Ochiq maydon', 'Fotografiya'],
    amenitiesRu: ['Исторический вид', 'Национальный дизайн', 'Открытая терраса', 'Фотозона'],
    cuisine: ['O\'zbek', 'Sharq', 'Milliy'],
    cuisineRu: ['Узбекская', 'Восточная', 'Национальная'],
    workingHours: {
      monday: '08:00 - 22:00',
      tuesday: '08:00 - 22:00',
      wednesday: '08:00 - 22:00',
      thursday: '08:00 - 22:00',
      friday: '08:00 - 23:00',
      saturday: '08:00 - 23:00',
      sunday: '08:00 - 22:00'
    },
    featured: true,
    contacts: {
      phone: '+998 92 345 67 89',
      email: 'registon@terrace.uz',
      telegram: 'registon_terrace',
      instagram: 'registon_terrace_samarkand'
    },
    coordinates: {
      lat: 39.6542,
      lng: 66.9597
    }
  },
  {
    id: 'c4',
    name: 'Buxoro Courtyard',
    nameRu: 'Бухарский Дворик',
    city: 'bukhara',
    district: 'Eski Shahar',
    districtRu: 'Старый Город',
    address: 'Lyabi Hauz, 8',
    addressRu: 'Ляби-Хауз, 8',
    priceRange: 'moderate',
    averagePricePerPerson: 120000,
    rating: 4.6,
    images: [
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Qadimiy Buxoro markazidagi an\'anaviy hovli qahvaxonasi. Milliy me\'morchilik va shinam muhit.',
    descriptionRu: 'Традиционное дворовое кафе в центре старой Бухары. Национальная архитектура и уютная атмосфера.',
    atmosphere: ['An\'anaviy', 'Shinam', 'Tarixiy'],
    atmosphereRu: ['Традиционная', 'Уютная', 'Историческая'],
    amenities: ['Milliy dizayn', 'Hovli', 'Choy marosimi', 'Soyali joy'],
    amenitiesRu: ['Национальный дизайн', 'Дворик', 'Чайная церемония', 'Тенистое место'],
    cuisine: ['O\'zbek', 'Buxoro', 'Choy'],
    cuisineRu: ['Узбекская', 'Бухарская', 'Чайная'],
    workingHours: {
      monday: '07:00 - 22:00',
      tuesday: '07:00 - 22:00',
      wednesday: '07:00 - 22:00',
      thursday: '07:00 - 22:00',
      friday: '07:00 - 23:00',
      saturday: '07:00 - 23:00',
      sunday: '07:00 - 22:00'
    },
    featured: false,
    contacts: {
      phone: '+998 93 456 78 90',
      email: 'courtyard@bukhara.uz',
      telegram: 'bukhara_courtyard',
      instagram: 'bukhara_courtyard_cafe'
    },
    coordinates: {
      lat: 39.7747,
      lng: 64.4286
    }
  },
  {
    id: 'c5',
    name: 'Garden Breeze',
    nameRu: 'Садовый Бриз',
    city: 'tashkent',
    district: 'Chilonzor',
    districtRu: 'Чиланзар',
    address: 'Chilonzor ko\'chasi, 25',
    addressRu: 'ул. Чиланзар, 25',
    priceRange: 'budget',
    averagePricePerPerson: 80000,
    rating: 4.4,
    images: [
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Yashil bog\' o\'rtasidagi shinam qahvaxona. Tabiiy muhit va tinch atmosfera.',
    descriptionRu: 'Уютное кафе в зеленом саду. Природная среда и спокойная атмосфера.',
    atmosphere: ['Tabiiy', 'Tinch', 'Yashil'],
    atmosphereRu: ['Природная', 'Спокойная', 'Зеленая'],
    amenities: ['Bog\'', 'Bolalar maydoni', 'Wi-Fi', 'Parking'],
    amenitiesRu: ['Сад', 'Детская площадка', 'Wi-Fi', 'Парковка'],
    cuisine: ['Yevropa', 'Fast Food', 'Salat'],
    cuisineRu: ['Европейская', 'Фаст-фуд', 'Салаты'],
    workingHours: {
      monday: '08:00 - 22:00',
      tuesday: '08:00 - 22:00',
      wednesday: '08:00 - 22:00',
      thursday: '08:00 - 22:00',
      friday: '08:00 - 23:00',
      saturday: '08:00 - 23:00',
      sunday: '09:00 - 22:00'
    },
    featured: false,
    contacts: {
      phone: '+998 94 567 89 01',
      email: 'garden@breeze.uz',
      telegram: 'garden_breeze',
      instagram: 'garden_breeze_cafe'
    },
    coordinates: {
      lat: 41.2856,
      lng: 69.2034
    }
  },
  {
    id: 'c6',
    name: 'Moonlight Lounge',
    nameRu: 'Лунный Лаунж',
    city: 'tashkent',
    district: 'Shayxontohur',
    districtRu: 'Шайхантахур',
    address: 'Navoi ko\'chasi, 78',
    addressRu: 'ул. Навои, 78',
    priceRange: 'expensive',
    averagePricePerPerson: 300000,
    rating: 4.8,
    images: [
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Kechki vaqt uchun maxsus mo\'ljallangan hashamatli lounge. Romantik yoritish va premium xizmat.',
    descriptionRu: 'Роскошный лаунж, специально предназначенный для вечернего времени. Романтическое освещение и премиум-сервис.',
    atmosphere: ['Hashamatli', 'Kechki', 'Romantik'],
    atmosphereRu: ['Роскошная', 'Вечерняя', 'Романтичная'],
    amenities: ['Premium xizmat', 'Jonli musiqa', 'Cocktail bar', 'VIP xonalar'],
    amenitiesRu: ['Премиум-сервис', 'Живая музыка', 'Коктейль-бар', 'VIP-комнаты'],
    cuisine: ['Yevropa', 'Fusion', 'Cocktail'],
    cuisineRu: ['Европейская', 'Фьюжн', 'Коктейли'],
    workingHours: {
      monday: '18:00 - 02:00',
      tuesday: '18:00 - 02:00',
      wednesday: '18:00 - 02:00',
      thursday: '18:00 - 02:00',
      friday: '18:00 - 03:00',
      saturday: '18:00 - 03:00',
      sunday: '18:00 - 02:00'
    },
    featured: true,
    contacts: {
      phone: '+998 95 678 90 12',
      email: 'moonlight@lounge.uz',
      telegram: 'moonlight_lounge',
      instagram: 'moonlight_lounge_tashkent'
    },
    coordinates: {
      lat: 41.3193,
      lng: 69.2685
    }
  },
  {
    id: 'c7',
    name: 'Cozy Corner',
    nameRu: 'Уютный Уголок',
    city: 'andijan',
    district: 'Markaziy',
    districtRu: 'Центральный',
    address: 'Bobur ko\'chasi, 33',
    addressRu: 'ул. Бабура, 33',
    priceRange: 'budget',
    averagePricePerPerson: 70000,
    rating: 4.3,
    images: [
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Kichik va shinam qahvaxona. Oilaviy muhit va do\'stona xizmat.',
    descriptionRu: 'Маленькое и уютное кафе. Семейная атмосфера и дружелюбный сервис.',
    atmosphere: ['Shinam', 'Oilaviy', 'Do\'stona'],
    atmosphereRu: ['Уютная', 'Семейная', 'Дружелюбная'],
    amenities: ['Wi-Fi', 'Kitob o\'qish', 'Uy taomi', 'Parking'],
    amenitiesRu: ['Wi-Fi', 'Чтение книг', 'Домашняя еда', 'Парковка'],
    cuisine: ['Uy taomi', 'O\'zbek', 'Choy'],
    cuisineRu: ['Домашняя', 'Узбекская', 'Чайная'],
    workingHours: {
      monday: '07:00 - 21:00',
      tuesday: '07:00 - 21:00',
      wednesday: '07:00 - 21:00',
      thursday: '07:00 - 21:00',
      friday: '07:00 - 22:00',
      saturday: '07:00 - 22:00',
      sunday: '08:00 - 21:00'
    },
    featured: false,
    contacts: {
      phone: '+998 96 789 01 23',
      email: 'cozy@corner.uz',
      telegram: 'cozy_corner_andijan',
      instagram: 'cozy_corner_cafe'
    },
    coordinates: {
      lat: 40.7821,
      lng: 72.3442
    }
  },
  {
    id: 'c8',
    name: 'Silk Road Coffee',
    nameRu: 'Кофе Шелкового Пути',
    city: 'namangan',
    district: 'Uychi',
    districtRu: 'Уйчи',
    address: 'Navoiy ko\'chasi, 56',
    addressRu: 'ул. Навои, 56',
    priceRange: 'moderate',
    averagePricePerPerson: 100000,
    rating: 4.5,
    images: [
      'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Ipak yo\'li an\'analarini aks ettiruvchi qahva uyi. Maxsus qahva navlari va shirinliklar.',
    descriptionRu: 'Кофейня, отражающая традиции Шелкового пути. Специальные сорта кофе и сладости.',
    atmosphere: ['Tarixiy', 'Aromatli', 'Shinam'],
    atmosphereRu: ['Историческая', 'Ароматная', 'Уютная'],
    amenities: ['Maxsus qahva', 'Shirinliklar', 'Wi-Fi', 'Kitoblar'],
    amenitiesRu: ['Специальный кофе', 'Сладости', 'Wi-Fi', 'Книги'],
    cuisine: ['Qahva', 'Shirinlik', 'Yevropa'],
    cuisineRu: ['Кофе', 'Сладости', 'Европейская'],
    workingHours: {
      monday: '07:00 - 22:00',
      tuesday: '07:00 - 22:00',
      wednesday: '07:00 - 22:00',
      thursday: '07:00 - 22:00',
      friday: '07:00 - 23:00',
      saturday: '07:00 - 23:00',
      sunday: '08:00 - 22:00'
    },
    featured: false,
    contacts: {
      phone: '+998 97 890 12 34',
      email: 'silkroad@coffee.uz',
      telegram: 'silkroad_coffee',
      instagram: 'silkroad_coffee_namangan'
    },
    coordinates: {
      lat: 40.9983,
      lng: 71.6726
    }
  }
];

export const atmosphereOptions = [
  'Romantik', 'Shinam', 'Zamonaviy', 'An\'anaviy', 'Hashamatli', 
  'Tinch', 'Tabiiy', 'Tarixiy', 'Kechki', 'Yashil'
];

export const amenityOptions = [
  'Ochiq maydon', 'Wi-Fi', 'Jonli musiqa', 'Maxsus burchaklar',
  'Shahar manzarasi', 'Bar', 'Parking', 'VIP xonalar',
  'Milliy dizayn', 'Fotografiya', 'Bolalar maydoni'
];

export const cuisineOptions = [
  'O\'zbek', 'Yevropa', 'Italyan', 'Osiyo', 'Fusion',
  'Fast Food', 'Qahva', 'Shirinlik', 'Choy', 'Cocktail'
];

export const cities = [
  'tashkent', 'samarkand', 'bukhara', 'andijan', 'namangan', 'fergana'
];