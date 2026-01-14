
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Page } from '../types';
import { COLORS } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Talent', path: Page.Talent },
    { label: 'Campagnes', path: Page.Cases },
    { label: 'Over Ons', path: Page.About },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#F9F7F2] border-y-2 border-[#1A1A1A] py-4 px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-headline text-2xl md:text-3xl tracking-tighter leading-none uppercase group-hover:text-[#f0777b] transition-colors">
            House of <br /> Engagement
          </span>
        </Link>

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

        {/* Mobile Menu Trigger Placeholder */}
        <button className="md:hidden font-headline text-xl uppercase">Menu</button>
      </header>

      <main className="flex-grow">{children}</main>

      {/* Simple Footer */}
      <footer className="border-t-2 border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F7F2] py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-headline text-3xl uppercase mb-4">House of Engagement</h4>
            <p className="font-body text-sm opacity-70">
              Wij maken content die mensen daadwerkelijk willen zien. Geen databases, maar persoonlijk contact.
            </p>
          </div>
          <div>
            <h5 className="font-headline text-xl uppercase mb-4">Navigatie</h5>
            <ul className="space-y-2 font-body text-sm">
              <li><Link to={Page.Talent}>Onze Makers</Link></li>
              <li><Link to={Page.Cases}>Onze Cases</Link></li>
              <li><Link to={Page.Contact}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xl uppercase mb-4">Volg ons</h5>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#f0777b]">TikTok</a>
              <a href="#" className="hover:text-[#f0777b]">Instagram</a>
              <a href="#" className="hover:text-[#f0777b]">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center font-body text-xs opacity-50">
          © {new Date().getFullYear()} House of Engagement. Alle rechten voorbehouden.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
