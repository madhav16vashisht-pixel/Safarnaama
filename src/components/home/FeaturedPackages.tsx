
import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Clock, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../../constants';
import BookingModal from '../booking/BookingModal';

import { Link } from 'react-router-dom';

export default function FeaturedPackages() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const openBooking = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="font-serif text-5xl font-bold tracking-tight italic text-white">
            Curated <span className="text-accent">Escapes</span>
          </h2>
          <Link 
            to="/packages"
            className="hidden md:flex items-center gap-4 font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-accent transition-colors group"
          >
            View All Packages
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] mb-8 glass-panel border-white/10 shadow-2xl">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-white/10 text-white">
                  <Star className="w-3 h-3 fill-accent text-accent" />
                  <span className="font-sans text-[10px] font-bold">{pkg.rating}</span>
                </div>
                <div className="absolute top-6 right-6 bg-accent text-black px-4 py-1.5 rounded-full shadow-lg shadow-accent/20">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Featured</span>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10">
                  <button 
                    onClick={() => openBooking(pkg.title)}
                    className="w-full py-4 bg-accent text-black rounded-full font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all"
                  >
                    Book This Trip
                  </button>
                </div>
              </div>

              <div className="px-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-white/30 font-sans text-[10px] font-bold uppercase tracking-widest">
                    <Clock className="w-3 h-3" />
                    {pkg.duration}
                  </div>
                  <p className="font-serif text-2xl font-bold text-accent">₹{pkg.price.toLocaleString()}</p>
                </div>
                <h3 className="font-serif text-3xl font-bold text-white group-hover:text-accent transition-colors mb-2 leading-tight">{pkg.title}</h3>
                <p className="font-sans text-sm text-white/40 line-clamp-2 leading-relaxed italic">{pkg.destination}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName={selectedPackage}
      />
    </section>
  );
}
