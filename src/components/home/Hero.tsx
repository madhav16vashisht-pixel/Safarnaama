
import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BookingModal from '../booking/BookingModal';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      navigate(`/packages?q=${encodeURIComponent(destination)}`);
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1920" 
          alt="Himalayan Mountains" 
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F2ED]/10 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-1.5 border border-white/20 rounded-full text-white/60 font-sans text-[10px] font-bold uppercase tracking-[0.4em] mb-8">
            Experience the Unseen Bharat
          </span>
          <h1 className="font-serif text-7xl md:text-9xl text-white font-bold leading-tight tracking-tighter mb-8 italic">
            Where Souls <br />
            Meet the <span className="text-accent underline decoration-accent/30 underline-offset-8">Horizon</span>
          </h1>
        </motion.div>

        {/* Search Bar Widget */}
        <motion.form 
          onSubmit={handleSearch}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="glass-panel p-2 md:p-3 rounded-2xl md:rounded-[40px] shadow-2xl max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-2"
        >
          <div className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 rounded-full transition-colors group relative">
            <MapPin className="w-5 h-5 text-accent" />
            <div className="text-left flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Destination</p>
              <input 
                type="text" 
                placeholder="Where are you going?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/20 italic font-medium"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 rounded-full transition-colors cursor-pointer border-l border-white/10">
            <Calendar className="w-5 h-5 text-accent" />
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Date</p>
              <p className="font-medium text-white/80 whitespace-nowrap overflow-hidden text-ellipsis">Aug 12 - Aug 18</p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 rounded-full transition-colors cursor-pointer border-l border-white/10">
            <Users className="w-5 h-5 text-accent" />
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Travelers</p>
              <p className="font-medium text-white/80 whitespace-nowrap overflow-hidden text-ellipsis">2 Adults</p>
            </div>
          </div>

          <button 
            type="submit"
            className="bg-accent hover:brightness-110 text-black rounded-full flex items-center justify-center gap-3 font-bold uppercase tracking-widest transition-all group overflow-hidden relative shadow-lg shadow-accent/20 min-h-[60px]"
          >
            <span className="relative z-10 text-xs">Search Plans</span>
            <Search className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform" />
          </button>
        </motion.form>
      </div>

      {/* Decorative vertical text */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 overflow-hidden">
        <p className="vertical-rl rotate-180 font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-white/40">
          Scroll to explore Safarnaama
        </p>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName="Custom General Inquiry"
      />
    </section>
  );
}
