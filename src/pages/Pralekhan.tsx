
import { useState } from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { User, Calendar, ArrowUpRight, Search } from 'lucide-react';
import BookingModal from '../components/booking/BookingModal';
import { useAuth } from '../lib/AuthContext';
import AuthModal from '../components/auth/AuthModal';

export default function Pralekhan() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user } = useAuth();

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
      className="bg-transparent min-h-screen pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/5 pb-16">
          <div className="max-w-3xl">
             <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-6">The Community Blog</span>
             <h1 className="font-serif text-7xl md:text-8xl font-bold italic mb-8 text-white">Pralekhan</h1>
             <p className="font-sans text-xl text-white/40 leading-relaxed max-w-2xl">
                Where the ink meets the wanderer. A sanctuary for travel stories, deep reflections, 
                and local secrets shared by the Safarnaama family.
             </p>
          </div>
          
          <div className="w-full md:w-80 group">
             <div className="relative glass-panel p-4 rounded-full group-focus-within:border-accent transition-all border-white/10">
                <Search className="w-5 h-5 absolute right-6 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-accent transition-colors" />
                <input 
                   type="text" 
                   placeholder="Search stories..." 
                   className="w-full bg-transparent outline-none font-sans text-sm italic pr-10 text-white placeholder:text-white/20"
                />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-32">
            {BLOG_POSTS.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="w-full md:w-1/2 aspect-[4/5] rounded-[40px] overflow-hidden glass-panel border-white/10 shadow-2xl">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-6 mb-8 text-[10px] font-bold uppercase tracking-widest text-accent">
                       <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {post.author}
                       </div>
                       <div className="flex items-center gap-2 text-white/20">
                          <Calendar className="w-4 h-4" />
                          {post.date}
                       </div>
                    </div>
                    <h2 className="font-serif text-5xl font-bold mb-6 leading-tight text-white group-hover:text-accent transition-colors decoration-accent/30 decoration-4 underline-offset-8 group-hover:underline italic">
                      {post.title}
                    </h2>
                    <p className="font-sans text-white/40 text-lg leading-relaxed mb-8">
                       {post.excerpt}
                    </p>
                    <button 
                      onClick={() => handleAuthorizedAction(() => setIsModalOpen(true))}
                      className="flex items-center gap-4 font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-white/60 hover:text-accent hover:gap-6 transition-all group"
                    >
                      Read Journey
                      <ArrowUpRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="p-10 glass-panel rounded-[40px] border-white/10">
               <h3 className="font-serif text-2xl font-bold mb-8 text-white italic">Join the Guild</h3>
               <p className="font-sans text-sm text-white/30 leading-relaxed mb-8">
                 Have a story that burns to be told? Join 5,000+ wanderers and start your Safar chronicling today.
               </p>
               <button 
                 onClick={() => handleAuthorizedAction(() => setIsModalOpen(true))}
                 className="w-full py-4 bg-accent text-black rounded-full font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all shadow-lg shadow-accent/20"
               >
                 Write your Safar
               </button>
            </div>

            <div className="px-6">
              <h3 className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] mb-10 text-white/20">Trending Narratives</h3>
              <div className="space-y-12">
                {['The Golden sands of Jaisalmer', 'Lost in Spiti Valley', 'Kerala Houseboat Secrets'].map((title, i) => (
                  <div key={i} className="flex gap-6 group cursor-pointer">
                    <span className="font-serif text-4xl font-bold text-white/5 group-hover:text-accent transition-colors">0{i+1}</span>
                    <h4 className="font-serif text-xl font-bold leading-snug text-white/80 group-hover:text-accent transition-colors italic">{title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName="Writer Guild Application"
      />

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </motion.div>
  );
}
