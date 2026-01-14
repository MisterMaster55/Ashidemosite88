
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Page } from '../types';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Talent', path: Page.Talent },
    { label: 'Campagnes', path: Page.Cases },
    { label: 'Over Ons', path: Page.About },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#F9F7F2] border-y-2 border-[#1A1A1A] py-3 md:py-4 px-4 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <span className="font-headline text-xl md:text-3xl tracking-tighter leading-none uppercase group-hover:text-[#f0777b] transition-colors">
            House of <br className="hidden md:block" /> Engagement
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-body font-bold uppercase text-sm">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`hover:text-[#f0777b] transition-colors ${
                location.pathname === item.path ? 'text-[#f0777b]' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={Page.Contact}
            className="bg-[#f0777b] text-[#1A1A1A] px-6 py-2 border-2 border-[#1A1A1A] hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_#1A1A1A]"
          >
            Start een campagne
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden font-headline text-xl uppercase flex items-center gap-2"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[49] bg-[#F9F7F2] pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className="font-headline text-4xl uppercase tracking-tighter hover:text-[#f0777b]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to={Page.Contact}
                onClick={closeMenu}
                className="font-headline text-4xl uppercase tracking-tighter text-[#f0777b]"
              >
                Contact
              </Link>
            </nav>
            
            <div className="mt-12 pt-12 border-t-2 border-black/10 flex flex-col gap-4 font-body text-sm uppercase font-bold">
              <a href="#">TikTok</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">{children}</main>

      {/* Responsive Footer */}
      <footer className="border-t-2 border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F7F2] py-12 md:py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-headline text-2xl md:text-3xl uppercase mb-4 tracking-tighter">House of Engagement</h4>
            <p className="font-body text-sm opacity-70 leading-relaxed max-w-sm">
              Wij maken content die mensen daadwerkelijk willen zien. Geen databases, maar persoonlijk contact.
            </p>
          </div>
          <div>
            <h5 className="font-headline text-xl uppercase mb-6 tracking-tighter border-b border-white/10 pb-2">Navigatie</h5>
            <ul className="space-y-3 font-body text-sm uppercase font-bold tracking-wider">
              <li><Link to={Page.Talent} className="hover:text-[#f0777b]">Onze Makers</Link></li>
              <li><Link to={Page.Cases} className="hover:text-[#f0777b]">Onze Cases</Link></li>
              <li><Link to={Page.Contact} className="hover:text-[#f0777b]">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xl uppercase mb-6 tracking-tighter border-b border-white/10 pb-2">Volg ons</h5>
            <div className="flex flex-col gap-3 font-body text-sm uppercase font-bold tracking-wider">
              <a href="#" className="hover:text-[#f0777b]">TikTok</a>
              <a href="#" className="hover:text-[#f0777b]">Instagram</a>
              <a href="#" className="hover:text-[#f0777b]">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 text-center font-body text-[10px] md:text-xs opacity-50 uppercase tracking-widest">
          © {new Date().getFullYear()} House of Engagement. Alle rechten voorbehouden.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
