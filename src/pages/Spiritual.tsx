
import { useState } from 'react';
import { motion } from 'motion/react';
import { Sunrise, Trees, Waves, Wind } from 'lucide-react';
import BookingModal from '../components/booking/BookingModal';

const spiritualDestinations = [
  { name: 'Rishikesh', state: 'Uttarakhand', image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800', type: 'Yoga Capital' },
  { name: 'Amritsar', state: 'Punjab', image: 'https://images.unsplash.com/photo-1588096344356-9b60a22956cf?auto=format&fit=crop&q=80&w=800', type: 'Golden Temple' },
  { name: 'Tirupati', state: 'Andhra Pradesh', image: 'https://images.unsplash.com/photo-1600667355106-96024976451e?auto=format&fit=crop&q=80&w=800', type: 'Seven Hills' },
  { name: 'Puri', state: 'Odisha', image: 'https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&q=80&w=800', type: 'Jagannath' },
];

export default function Spiritual() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const openBooking = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-transparent"
    >
      <section className="h-[70vh] relative flex items-center justify-center pt-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 scale-110">
          <img 
            src="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=1920" 
            alt="Spiritual" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="font-serif text-7xl md:text-9xl text-white font-bold italic mb-6">Moksha <br /> <span className="text-accent underline decoration-accent/30 underline-offset-8">Yatras</span></h1>
            <p className="font-sans text-xl text-white/40 max-w-2xl mx-auto leading-relaxed italic">
              Embark on a voyage within. Our spiritual packages are designed to provide peace, 
              clarity, and a connection with the divine heritage of Bharat.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 -mt-40 relative z-20">
            {spiritualDestinations.map((dest, i) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                className="group cursor-pointer"
                onClick={() => openBooking(dest.name + " Yatra")}
              >
                <div className="glass-panel p-8 rounded-[40px] hover:shadow-glow transition-all duration-500 border-white/10">
                  <div className="aspect-square rounded-[32px] overflow-hidden mb-8">
                    <img src={dest.image} alt={dest.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2 text-white italic">{dest.name}</h3>
                  <p className="text-[10px] text-white/20 font-sans uppercase tracking-[0.3em] font-bold mb-6">{dest.state}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent italic">{dest.type}</span>
                    <button className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-all group-hover:scale-110">
                      <Sunrise className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-24 items-center">
            <div className="md:col-span-1">
               <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Spiritual Heritage</span>
               <h2 className="font-serif text-5xl font-bold mb-8 text-white leading-tight italic">Guided by <br /> Tradition</h2>
               <p className="font-sans text-white/40 leading-relaxed mb-10 text-sm">
                 We work with local pundits and authorized guides to ensure your spiritual experience is both authentic and comfortable. 
                 Special arrangements for senior citizens and differently-abled devotees.
               </p>
               <ul className="space-y-6">
                 {[Sunrise, Trees, Waves, Wind].map((Icon, i) => (
                   <li 
                    key={i} 
                    className="flex items-center gap-6 group cursor-pointer"
                    onClick={() => openBooking(`Holistic Gate ${i+1} Access`)}
                   >
                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent ring-1 ring-white/10 group-hover:bg-accent group-hover:text-black transition-all">
                       <Icon className="w-5 h-5" />
                     </div>
                     <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">Holistic Gate {i+1}</span>
                   </li>
                 ))}
               </ul>
            </div>
            
            <div className="md:col-span-2 grid grid-cols-2 gap-8 h-[600px]">
               <div className="h-full rounded-[60px] overflow-hidden glass-panel border-white/5">
                  <img src="https://images.unsplash.com/photo-1518005020250-14e3666d66cc?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
               </div>
               <div className="space-y-8">
                  <div className="h-[calc(50%-16px)] rounded-[60px] overflow-hidden glass-panel border-white/5">
                     <img src="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
                  </div>
                  <div className="h-[calc(50%-16px)] rounded-[60px] overflow-hidden baba-gradient p-12 flex flex-col justify-end shadow-2xl shadow-accent/20">
                     <h4 className="text-black font-serif text-3xl font-bold mb-4 italic leading-tight">Custom Pilgrimage?</h4>
                     <p className="text-black/60 font-sans text-[10px] font-bold uppercase tracking-widest mb-6 leading-relaxed">Let Ghumakkad Baba design a personal yatra just for you.</p>
                     <button 
                       onClick={() => openBooking("Custom Pilgrimage")}
                       className="py-4 bg-black text-accent rounded-full font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all"
                     >
                       Seek Guidance
                     </button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName={selectedPackage}
      />
    </motion.div>
  );
}
