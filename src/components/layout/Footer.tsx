
import { Heart, Instagram, Twitter, Facebook, Mail, Compass, ArrowRight, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-gradient pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24 pb-16 border-b border-white/5 text-white">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8 group cursor-pointer">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform">
                <Compass className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-serif text-4xl font-bold italic text-white">Safarnaama</h3>
            </div>
            <p className="font-sans text-white/40 max-w-md leading-relaxed italic text-sm mb-8">
              "Jiski masti zinda hai, uski hasti zinda hai." <br />
              Your partner in every Safar, discovering the soul of Bharat.
            </p>
            <div className="flex gap-4 mt-8">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-8">Exploration</h4>
            <ul className="space-y-4">
              {['Spiritual Tours', 'Weekend Getaways', 'Adventure Trips', 'Corporate Stays'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-white/40 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-8">Community</h4>
            <ul className="space-y-4">
              {['Pralekhan (Blog)', 'Travel Stories', 'Volunteer with Us', 'Refer a Friend'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-white/40 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 font-sans text-[10px] uppercase tracking-[0.3em] font-medium text-white/50">
          <p>© 2024 Safarnaama Travels Pvt. Ltd.</p>
          <div className="flex items-center gap-2">
            Made with <Heart className="w-3 h-3 text-accent fill-accent" /> for the Wandering Soul
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
