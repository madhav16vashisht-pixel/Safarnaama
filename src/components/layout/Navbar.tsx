
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Palmtree, Map, Users, LogOut, User as UserIcon, Wind, Sunrise } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import BookingModal from '../booking/BookingModal';
import AuthModal from '../auth/AuthModal';
import { useAuth } from '../../lib/AuthContext';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', path: '/', icon: Map },
    { name: 'Packages', path: '/packages', icon: Compass },
    { name: 'Hotels', path: '/hotels', icon: Palmtree },
    { name: 'Buses', path: '/buses', icon: Wind },
    { name: 'Spiritual', path: '/spiritual', icon: Sunrise },
    { name: 'Pralekhan', path: '/pralekhan', icon: Users },
  ];

  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <>
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
          isScrolled ? "bg-white/5 backdrop-blur-md shadow-sm border-b border-white/10" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2">
            <div className="w-10 h-10 bg-accent flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 rounded-lg">
              <span className="text-black font-serif text-2xl font-bold italic">S</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-white transition-colors">
              Safarnaama
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-accent relative group",
                  location.pathname === link.path ? "text-accent" : "text-white/60"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                  location.pathname === link.path && "w-full"
                )} />
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-full border-white/10">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full" />
                  ) : (
                    <UserIcon className="w-4 h-4 text-accent" />
                  )}
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest truncate max-w-[100px]">
                    {user.displayName?.split(' ')[0] || 'User'}
                  </span>
                  <button 
                    onClick={handleSignOut}
                    className="text-white/40 hover:text-red-500 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="px-6 py-2 glass-panel border-white/10 text-white hover:bg-white/10 rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all"
              >
                Sign In
              </button>
            )}

            <button 
              onClick={() => setIsBookingOpen(true)}
              className="px-6 py-2 border border-accent/30 text-accent hover:bg-accent hover:text-black rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X/> : <Menu className={cn(isScrolled || location.pathname !== '/' ? "text-white" : "text-white")} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 glass-panel backdrop-blur-3xl border-b border-white/10 p-6 md:hidden shadow-xl"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-4 font-serif text-2xl transition-colors",
                      location.pathname === link.path ? "text-accent" : "text-white"
                    )}
                  >
                    <link.icon className="w-6 h-6 text-accent" />
                    {link.name}
                  </Link>
                ))}
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsBookingOpen(true);
                  }}
                  className="w-full py-4 bg-accent text-black rounded-xl font-bold uppercase tracking-widest"
                >
                  Book a Trip
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        packageName="General Booking Inquiry"
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </>
  );
}
