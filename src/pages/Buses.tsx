
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Clock, Star, Users, Loader2, ArrowRight, Wind } from 'lucide-react';
import { travelService, Bus } from '../services/travelService';
import BookingModal from '../components/booking/BookingModal';

export default function Buses() {
  const [from, setFrom] = useState('Delhi');
  const [to, setTo] = useState('Manali');
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState<string | undefined>(undefined);

  const fetchBuses = async (f: string, t: string) => {
    setLoading(true);
    try {
      const data = await travelService.searchBuses(f, t);
      setBuses(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses('Delhi', 'Manali');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (from.trim() && to.trim()) fetchBuses(from, to);
  };

  const openBooking = (busInfo: string) => {
    setSelectedBus(busInfo);
    setIsModalOpen(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-32 pb-24 px-6 bg-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4 block text-center">Seamless Transit</span>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white italic mb-12 text-center">
            The <span className="text-accent">Red</span> Carpet <span className="italic">Ride</span>
          </h1>
          
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative group">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-6">From</label>
              <div className="relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <input 
                  type="text"
                  placeholder="Origin"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-14 pr-6 text-white outline-none focus:border-accent transition-all italic"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-6">To</label>
              <div className="relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <input 
                  type="text"
                  placeholder="Destination"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-14 pr-6 text-white outline-none focus:border-accent transition-all italic"
                />
              </div>
            </div>

            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full py-5 bg-accent text-black rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-4 hover:brightness-110 transition-all shadow-xl shadow-accent/10"
              >
                <Search className="w-4 h-4" />
                Find Buses
              </button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center gap-6">
            <Wind className="w-16 h-16 text-accent animate-spin" />
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-white/30 italic">Calculating the best routes...</p>
          </div>
        ) : (
          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {buses.map((bus, i) => (
                <motion.div
                  key={bus.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel group p-8 rounded-[40px] border-white/5 hover:border-white/20 transition-all flex flex-col md:flex-row items-center gap-12"
                >
                  <div className="w-full md:w-64">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center text-accent">
                        <Wind className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-white italic">{bus.operator}</h3>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{bus.type}</p>
                  </div>

                  <div className="flex-1 flex items-center justify-between gap-12 w-full">
                    <div className="text-center">
                      <p className="text-white font-serif text-3xl font-bold">{bus.departure}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mt-1">{from}</p>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center">
                       <div className="w-full max-w-[120px] h-0.5 bg-white/5 relative">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-accent rounded-full" />
                       </div>
                       <p className="text-[8px] font-bold uppercase tracking-widest text-white/40 mt-4 italic">{bus.duration}</p>
                    </div>

                    <div className="text-center">
                      <p className="text-white font-serif text-3xl font-bold">{bus.arrival}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mt-1">{to}</p>
                    </div>
                  </div>

                  <div className="w-full md:w-auto flex flex-col md:items-end gap-2 shrink-0">
                    <p className="text-accent font-serif text-4xl font-bold">₹{bus.price}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Star className="w-3 h-3 text-accent fill-accent" />
                        <span className="text-white text-[10px] font-bold">{bus.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3 text-white/20" />
                        <span className="text-white text-[10px] font-bold">{bus.seatsLeft} left</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full md:w-auto">
                    <button 
                      onClick={() => openBooking(`${bus.operator} - ${bus.departure}`)}
                      className="w-full px-12 py-5 bg-white/5 hover:bg-accent hover:text-black rounded-full font-bold uppercase tracking-[0.2em] text-[10px] transition-all border border-white/10 hover:border-accent flex items-center justify-center gap-4"
                    >
                      Select Seats
                      <ArrowRight className="w-4 h-4" />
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
        packageName={selectedBus}
      />
    </motion.div>
  );
}
