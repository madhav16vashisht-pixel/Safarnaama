
export interface Destination {
  id: string;
  name: string;
  location: string;
  image: string;
  description: string;
  category: 'Spiritual' | 'Adventure' | 'Leisure' | 'Historical';
}

export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}
