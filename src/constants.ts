import { Type } from "@google/genai";

export interface Product {
  id: string;
  name: string;
  price: number;
  old_price?: number;
  status?: 'active' | 'hidden';
  category: 'Мужское' | 'Женское' | 'Аксессуары';
  image: string;
  description: string;
  tech: string[];
  isNew?: boolean;
  isLimited?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'КОМПРЕССИОННЫЙ ТОП APEX',
    price: 5500,
    category: 'Мужское',
    image: 'https://picsum.photos/seed/apex1/800/1000',
    description: 'Разработан для максимального кровотока и стабильности мышц во время высокоинтенсивных тренировок.',
    tech: ['Отвод влаги', 'Растяжение в 4 стороны', 'Антибактериальное покрытие'],
    isNew: true
  },
  {
    id: '2',
    name: 'ЛЕГГИНСЫ KINETIC',
    price: 6200,
    category: 'Женское',
    image: 'https://picsum.photos/seed/kinetic1/800/1000',
    description: 'Сверхвысокий пояс и бесшовная конструкция для полного комфорта.',
    tech: ['Защита от просвечивания', 'Дышащая сетка', 'Компрессионная посадка'],
    isLimited: true
  },
  {
    id: '3',
    name: 'АТЛЕТИЧЕСКИЙ ПОЯС TITAN',
    price: 3800,
    category: 'Аксессуары',
    image: 'https://picsum.photos/seed/titan1/800/1000',
    description: 'Усиленный нейлоновый сердечник со стальной пряжкой для тяжелых весов.',
    tech: ['Стальная пряжка', 'Контурный дизайн', 'Промышленный нейлон'],
  },
  {
    id: '4',
    name: 'ШОРТЫ CORE PERFORMANCE',
    price: 3200,
    category: 'Мужское',
    image: 'https://picsum.photos/seed/core1/800/1000',
    description: 'Легкая ткань, созданная для взрывных движений.',
    tech: ['Быстрая сушка', 'Боковые разрезы', 'Карманы на молнии'],
  },
  {
    id: '5',
    name: 'СПОРТИВНЫЙ БРА ZENITH',
    price: 4200,
    category: 'Женское',
    image: 'https://picsum.photos/seed/zenith1/800/1000',
    description: 'Высокая поддержка для интенсивных нагрузок. Создан для самых тяжелых тренировок.',
    tech: ['Высокая поддержка', 'Регулируемые лямки', 'Съемные чашки'],
  },
  {
    id: '6',
    name: 'СПОРТИВНАЯ СУМКА STEALTH',
    price: 7200,
    category: 'Аксессуары',
    image: 'https://picsum.photos/seed/stealth1/800/1000',
    description: 'Водостойкий материал с отдельным отсеком для обуви.',
    tech: ['Водонепроницаемость', 'Карман для обуви', 'Мягкие лямки'],
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 СПОСОБОВ УСКОРИТЬ ГИПЕРТРОФИЮ',
    excerpt: 'Научно обоснованные методы максимизации мышечного роста в вашем следующем цикле.',
    image: 'https://picsum.photos/seed/blog1/800/600',
    date: '12 ОКТ, 2025'
  },
  {
    id: '2',
    title: 'ГИД ПО ПРЕДТРЕНИРОВОЧНЫМ КОМПЛЕКСАМ',
    excerpt: 'Что и когда есть для достижения пиковых показателей.',
    image: 'https://picsum.photos/seed/blog2/800/600',
    date: '15 ОКТ, 2025'
  }
];
