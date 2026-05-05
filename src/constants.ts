
import { Destination, TravelPackage, BlogPost } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Varanasi',
    location: 'Uttar Pradesh, India',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=1200',
    description: 'The spiritual capital of India, famous for its ghats and evening Ganga Aarti.',
    category: 'Spiritual'
  },
  {
    id: '2',
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200',
    description: 'A high-altitude Himalayan resort town known for its cool climate and snow-capped peaks.',
    category: 'Adventure'
  },
  {
    id: '3',
    name: 'Hampi',
    location: 'Karnataka, India',
    image: 'https://images.unsplash.com/photo-1508913912859-74359d7d4c0c?auto=format&fit=crop&q=80&w=1200',
    description: 'An ancient village dotted with numerous temple complexes from the Vijayanagara Empire.',
    category: 'Historical'
  },
  {
    id: '4',
    name: 'Munnar',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
    description: 'Breathtaking hills of Munnar, famous for its sprawling tea plantations.',
    category: 'Leisure'
  }
];

export const PACKAGES: TravelPackage[] = [
  {
    id: 'p1',
    title: 'Divine Varanasi Tour',
    destination: 'Varanasi',
    duration: '3 Days / 2 Nights',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1514222139-b57c483c58f9?auto=format&fit=crop&q=80&w=800',
    rating: 4.8
  },
  {
    id: 'p2',
    title: 'Himalayan Adventure',
    destination: 'Manali & Rohtang',
    duration: '5 Days / 4 Nights',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800',
    rating: 4.9
  },
  {
    id: 'p3',
    title: 'Kerala Backwater Cruise',
    destination: 'Alleppey',
    duration: '4 Days / 3 Nights',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800',
    rating: 4.7
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Finding Peace in the Ghats of Kashi',
    author: 'Aarav Sharma',
    date: '2024-05-10',
    image: 'https://images.unsplash.com/photo-1598977123418-454545337bfe?auto=format&fit=crop&q=80&w=800',
    excerpt: 'My journey through the narrow lanes of Varanasi and the soul-stirring evening Aarti...',
    content: 'Full story about Varanasi...'
  },
  {
    id: 'b2',
    title: 'The Silent Mountains: A Trek to Beas Kund',
    author: 'Neha Verma',
    date: '2024-04-22',
    image: 'https://images.unsplash.com/photo-1591154139335-51820059d399?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Surrounded by towering peaks, Beas Kund offered a tranquility I never knew existed...',
    content: 'Full trek story...'
  }
];
