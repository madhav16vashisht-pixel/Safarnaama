
import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { PACKAGES } from '../constants';
import { Star, Clock, Filter, ChevronDown, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import BookingModal from '../components/booking/BookingModal';

export default function Packages() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(query);

  const filteredPackages = useMemo(() => {
    return PACKAGES.filter(pkg => 
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const openBooking = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-6 min-h-screen bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="font-serif text-6xl font-bold mb-6 italic text-white">Curated <span className="text-accent underline decoration-accent/30 underline-offset-8">Experiences</span></h1>
            <div className="relative max-w-md mb-8">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input 
                type="text"
                placeholder="Search packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-14 pr-6 text-white outline-none focus:border-accent transition-all italic text-sm"
              />
            </div>
            <p className="font-sans text-white/40 text-lg leading-relaxed italic">
              Hand-picked itineraries designed by experts to give you the most authentic taste of each destination. 
              From luxury hotel stays to local bus transfers, we handle it all.
            </p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => openBooking("Filter Inquiry")}
              className="flex items-center gap-3 px-8 py-4 glass-panel rounded-full font-sans text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-all border-white/10"
            >
              <Filter className="w-4 h-4" />
              Filter By
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              onClick={() => openBooking("Special Deals Inquiry")}
              className="flex items-center gap-3 px-8 py-4 bg-accent text-black rounded-full font-sans text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-accent/20 transition-all hover:brightness-110"
            >
              Latest Deals
            </button>
          </div>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20">
            {filteredPackages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => openBooking(pkg.title)}
              >
                <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-8 glass-panel border-white/10 shadow-2xl">
                   <img 
                     src={pkg.image} 
                     alt={pkg.title} 
                     className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                     referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/20 to-transparent">
                      <div className="flex items-center justify-between mb-4">
                         <span className="bg-accent text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">₹{pkg.price.toLocaleString()}</span>
                         <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white border border-white/10 uppercase tracking-tighter text-[10px] font-bold">
                            <Star className="w-3 h-3 fill-accent text-accent" />
                            <span>{pkg.rating}</span>
                         </div>
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors">{pkg.title}</h3>
                      <p className="font-sans text-white/40 text-sm italic">{pkg.duration}</p>
                   </div>
                </div>
                
                <div className="px-4">
                   <div className="flex items-center gap-4 text-white/20 font-sans text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                      <div className="flex items-center gap-2">
                         <Clock className="w-4 h-4" />
                         Included Transports
                      </div>
                   </div>
                   <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      openBooking(pkg.title);
                    }}
                    className="w-full py-4 glass-panel text-white hover:bg-accent hover:text-black hover:border-accent border-white/5 transition-all rounded-full font-sans text-[10px] font-bold uppercase tracking-[0.4em]"
                  >
                      View Safar Details
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <h3 className="font-serif text-4xl text-white/20 italic">No packages found for "{searchQuery}"</h3>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-8 text-accent font-bold uppercase tracking-widest text-xs hover:underline"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName={selectedPackage}
      />
    </motion.div>
  );
}
