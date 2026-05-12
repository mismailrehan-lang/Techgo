import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Shockproof Transparent Case',
    description: 'Ultra-thin transparent case with reinforced corners for maximum protection without hiding your phone design.',
    price: 1200,
    category: 'mobile',
    subCategory: 'Cases',
    images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80'],
    stock: 50,
    rating: 4.8,
    reviewsCount: 124,
    specs: { 'Material': 'TPU + PC', 'Features': 'Military Grade Protection' }
  },
  {
    id: 'm2',
    name: '20W PD Fast Charger',
    description: 'Compact 20W USB-C Power Delivery wall charger for fast charging your devices safely.',
    price: 2500,
    category: 'mobile',
    subCategory: 'Chargers',
    images: ['https://images.unsplash.com/photo-1619441207978-3d326c46e2c9?w=600&q=80'],
    stock: 30,
    rating: 4.9,
    reviewsCount: 89,
    specs: { 'Output': '20W', 'Port': 'USB-C' }
  },
  {
    id: 'c1',
    name: 'RGB Mechanical Keyboard',
    description: 'Full-size mechanical keyboard with blue switches and customizable RGB backlighting for gaming.',
    price: 6500,
    category: 'computer',
    subCategory: 'Keyboards',
    images: ['https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80'],
    stock: 15,
    rating: 4.7,
    reviewsCount: 56,
    specs: { 'Switch Type': 'Mechanical Blue', 'Layout': '104 Keys' }
  },
  {
    id: 'c2',
    name: 'Wireless Ergonomic Mouse',
    description: 'Precision wireless mouse with adjustable DPI and ergonomic design for long working hours.',
    price: 3200,
    category: 'computer',
    subCategory: 'Mice',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80'],
    stock: 25,
    rating: 4.6,
    reviewsCount: 42,
    specs: { 'Connectivity': '2.4GHz Wireless', 'DPI': '800-1600' }
  },
  {
    id: 'm3',
    name: 'Braided 6ft Lightning Cable',
    description: 'Durable nylon braided charging cable, Apple MFi certified for reliable charging and data sync.',
    price: 1500,
    category: 'mobile',
    subCategory: 'Cables',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'],
    stock: 100,
    rating: 4.5,
    reviewsCount: 210,
    specs: { 'Length': '6ft (1.8m)', 'Material': 'Nylon Braided' }
  },
  {
    id: 'c3',
    name: '7-in-1 USB-C Hub',
    description: 'Multiport adapter with HDMI, USB 3.0, and SD card slots for your laptop.',
    price: 4800,
    category: 'computer',
    subCategory: 'USB Hubs',
    images: ['https://images.unsplash.com/photo-1563991655280-99c750435cfd?w=600&q=80'],
    stock: 12,
    rating: 4.8,
    reviewsCount: 33,
    specs: { 'HDMI': '4K @ 30Hz', 'USB': '3x USB 3.0' }
  }
];
