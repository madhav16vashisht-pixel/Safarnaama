
import { motion } from 'motion/react';
import { Compass, Palmtree, Map, Mountain, Sunrise, Church } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

const categories = [
  { name: 'Spiritual', icon: Sunrise, count: 24, color: 'text-accent', bg: 'glass-panel hover:border-accent/50' },
  { name: 'Adventure', icon: Mountain, count: 18, color: 'text-blue-400', bg: 'glass-panel hover:border-blue-400/50' },
  { name: 'Leisure', icon: Palmtree, count: 32, color: 'text-green-400', bg: 'glass-panel hover:border-green-400/50' },
  { name: 'Historical', icon: Church, count: 15, color: 'text-stone-400', bg: 'glass-panel hover:border-stone-400/50' },
  { name: 'Weekend', icon: Map, count: 12, color: 'text-purple-400', bg: 'glass-panel hover:border-purple-400/50' },
  { name: 'Group Tours', icon: Compass, count: 9, color: 'text-yellow-400', bg: 'glass-panel hover:border-yellow-400/50' },
];

export default function Categories() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Choose your essence</span>
            <h2 className="font-serif text-5xl font-bold tracking-tight text-white">How do you wish to travel today?</h2>
          </div>
          <p className="font-sans text-white/40 md:max-w-xs leading-relaxed text-sm">
            Every traveler has a unique soul. Find the category that speaks to your inner rhythm.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link to="/packages">
                <div className={cn(
                  "aspect-square rounded-[32px] flex flex-col items-center justify-center transition-all duration-500 group-hover:shadow-glow cursor-pointer",
                  cat.bg
                )}>
                  <cat.icon className={cn("w-10 h-10 mb-4 transition-transform group-hover:scale-110", cat.color)} strokeWidth={1.5} />
                  <h3 className="font-serif text-xl font-bold text-white text-center">{cat.name}</h3>
                  <p className="font-sans text-[10px] font-bold uppercase tracking-widest mt-1 opacity-30">{cat.count} Packages</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
