
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Star, Coffee, Wifi, Tv, Loader2, Calendar } from 'lucide-react';
import { travelService, Hotel } from '../services/travelService';
import BookingModal from '../components/booking/BookingModal';

export default function Hotels() {
  const [query, setQuery] = useState('Varanasi');
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<string | undefined>(undefined);

  const fetchHotels = async (city: string) => {
    setLoading(true);
    try {
      const data = await travelService.searchHotels(city);
      setHotels(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels('Varanasi');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) fetchHotels(query);
  };

  const openBooking = (hotelName: string) => {
    setSelectedHotel(hotelName);
    setIsModalOpen(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-32 pb-24 px-6 bg-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4 block">Luxury Stays</span>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white italic mb-12">
            Rest in <span className="text-accent underline decoration-accent/20 underline-offset-16">Elegance</span>
          </h1>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-0 bg-accent/20 blur-[60px] opacity-0 group-focus-within:opacity-100 transition-all duration-500" />
            <input 
              type="text"
              placeholder="Search city for the finest stays..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-6 px-10 text-white outline-none focus:border-accent transition-all italic text-lg relative z-10"
            />
            <button 
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-accent text-black rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-xl relative z-20"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center gap-6">
            <Loader2 className="w-16 h-16 text-accent animate-spin" />
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-white/30 italic">Curating your sanctuary...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {hotels.map((hotel, i) => (
                <motion.div
                  key={hotel.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel group rounded-[40px] overflow-hidden border-white/5 hover:border-white/20 transition-all"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                      <Star className="w-3 h-3 text-accent fill-accent" />
                      <span className="text-white text-[10px] font-bold">{hotel.rating}</span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-white italic mb-2">{hotel.name}</h3>
                        <div className="flex items-center gap-2 text-white/40 text-xs">
                          <MapPin className="w-3 h-3" />
                          {hotel.location}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-accent font-serif text-2xl font-bold leading-none">₹{hotel.pricePerNight}</p>
                        <p className="text-[8px] text-white/20 font-bold uppercase tracking-widest mt-1">/ Night</p>
                      </div>
                    </div>

                    <p className="text-white/40 text-sm italic mb-8 line-clamp-2">
                      {hotel.description}
                    </p>

                    <div className="flex flex-wrap gap-3 mb-10">
                      {hotel.features.slice(0, 3).map((f, idx) => (
                        <div key={idx} className="px-3 py-1 bg-white/5 rounded-full text-[8px] font-bold uppercase tracking-widest text-white/40 border border-white/5">
                          {f}
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => openBooking(hotel.name)}
                      className="w-full py-4 bg-white/5 group-hover:bg-accent group-hover:text-black rounded-full font-bold uppercase tracking-[0.2em] text-[10px] transition-all border border-white/10 group-hover:border-accent"
                    >
                      Check Availability
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageName={selectedHotel}
      />
    </motion.div>
  );
}
