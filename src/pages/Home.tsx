
import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedPackages from '../components/home/FeaturedPackages';
import WeatherWidget from '../components/home/WeatherWidget';
import BookingModal from '../components/booking/BookingModal';
import { useAuth } from '../lib/AuthContext';
import AuthModal from '../components/auth/AuthModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user } = useAuth();
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const openBooking = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  const handleAuthorizedAction = (action: () => void) => {
    if (user) {
      action();
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-transparent"
    >
      <Hero />
      <Categories />
      <FeaturedPackages />
      
      {/* Featured Destination Full Width */}
      <section className="relative h-[80vh] w-full flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 scale-105">
          <img 
            src="https://images.unsplash.com/photo-1514222139-b57c483c58f9?auto=format&fit=crop&q=80&w=1920" 
            alt="Varanasi Ghats" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Destination of the month</span>
            <h2 className="font-serif text-6xl md:text-8xl font-bold mb-8 italic">The Serene <br /> Varanasi</h2>
            <p className="font-sans text-lg text-white/50 leading-relaxed mb-10 max-w-md">
              Unfold the layers of history and spirituality in the world's oldest living city. 
              Join us for a curated journey through the sacred ghats and hidden gallis of Kashi.
            </p>
            <button 
              onClick={() => openBooking("The Serene Varanasi")}
              className="px-10 py-5 bg-accent hover:brightness-110 text-black rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-xl shadow-accent/20"
            >
              Explore Varanasi
            </button>
          </motion.div>
        </div>
      </section>

      <WeatherWidget />

      {/* Community Section Preview */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] relative z-10 rounded-[60px] overflow-hidden rotate-3 transition-transform group-hover:rotate-0 duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
                 alt="Community" 
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-accent/20 mix-blend-overlay" />
            </div>
            <div className="absolute inset-0 bg-accent/20 rounded-[60px] -rotate-3 z-0 blur-2xl opacity-50" />
          </div>
          
          <div>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Our Community</span>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8 text-white leading-tight">Travel is better when <span className="italic text-accent">Shared</span></h2>
            <p className="font-sans text-lg text-white/40 leading-relaxed mb-10 max-w-lg">
              Join Pralekhan, our exclusive blogging community where journeyers become storytellers. 
              Share your "Safar", connect with fellow nomads, and get inspired for your next escape.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/pralekhan"
                className="px-10 py-5 glass-panel text-white hover:bg-white/10 rounded-full font-bold uppercase tracking-widest text-xs transition-all text-center"
              >
                Read Stories
              </Link>
              <button 
                onClick={() => handleAuthorizedAction(() => openBooking("Blog Writer Registration"))}
                className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-xl hover:bg-accent hover:text-black"
              >
                Start Writing
              </button>
            </div>
          </div>
        </div>
      </section>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName={selectedPackage}
      />

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </motion.div>
  );
}
